// The sign-in by a code, for a TV, which has no browser to sign in with (RFC 8628): its user approves the code on crossbind
// cloud's page or in this app on a phone, and types the number shown there where the two are on different networks. And
// the phone's side of it: a TV's code looked up and decided with the token of one of the accounts signed in.
#include "preview.h"

#include <algorithm>
#include <chrono>
#include <condition_variable>
#include <future>
#include <memory>
#include <mutex>
#include <thread>

namespace preview {
namespace {

using crossbind::Call;
using Clock = std::chrono::steady_clock;

constexpr int MATCH_FROM = 10;
constexpr int MATCH_TO = 99;
constexpr int SLOW_DOWN_SECONDS = 5;
constexpr int LEAST_POLL_SECONDS = 1;
// The platform a TV signs in as.
const std::string TV = "androidtv";
const std::string TV_PAGE = "https://crossbind.dev/tv";
const std::string WRONG_NUMBER = "That was not the number shown where you approved. Start again.";
const std::string DENIED = "The sign-in was denied. Start again if that was not you.";
const std::string EXPIRED = "The code ran out after 10 minutes. Start again.";
const std::string ENDED = "This sign-in has ended. Start again in crossbind.";
const std::string NOT_STARTED = "crossbind cloud did not start the sign-in: try again.";
const std::string NO_CODE = "This code no longer works. Start again on your TV.";
const std::string SIGN_IN_AGAIN = "Sign in again to approve your TV.";

// A sign-in under way: the number its user types, once it is asked for.
struct SignIn {
    explicit SignIn(Call call) : call(std::move(call)) {}

    const Call call;
    std::mutex mutex;
    std::condition_variable changed;
    bool isEnded = false;
    bool asksNumber = false;
    std::optional<int> number;
};

std::mutex signInMutex;
std::shared_ptr<SignIn> running;

// Ends the sign-in, once: whether this call ended it, whose caller then answers its call.
bool endSignIn(const std::shared_ptr<SignIn> &attempt) {
    {
        std::lock_guard<std::mutex> lock(attempt->mutex);
        if (attempt->isEnded) return false;
        attempt->isEnded = true;
    }
    attempt->changed.notify_all();
    std::lock_guard<std::mutex> lock(signInMutex);
    if (running == attempt) running.reset();
    return true;
}

void failSignIn(const std::shared_ptr<SignIn> &attempt, const std::string &words) {
    if (endSignIn(attempt)) attempt->call.reject(words);
}

struct CloudAnswer {
    Failure failure;
    int status = 0;
    Value json;
};

// The cloud's answer to a poll, waited for on the sign-in's own thread.
CloudAnswer polledNow(const std::string &deviceCode, const std::optional<int> &number) {
    auto promise = std::make_shared<std::promise<CloudAnswer>>();
    std::future<CloudAnswer> answer = promise->get_future();
    const auto done = [promise](Failure failure, int status, Value json) { promise->set_value({std::move(failure), status, std::move(json)}); };
    if (authOrigin().empty()) {
        Value::Object body{{"device_code", deviceCode}};
        if (number) body.emplace_back("match", *number);
        askCloud("POST", "/v1/device/token", "", Value(std::move(body)).json(), done);
    } else {
        askCloud("POST", "/oauth/token", "", "grant_type=" + escapedValue("urn:ietf:params:oauth:grant-type:device_code") + "&client_id=crossbind-app&resource="
            + escapedValue(config().api) + "&device_code=" + escapedValue(deviceCode) + (number ? "&match=" + std::to_string(*number) : ""), done);
    }
    return answer.get();
}

// Asks the page for the number, which it takes from then on: whether its user typed one in time.
bool takeNumber(const std::shared_ptr<SignIn> &attempt, Clock::time_point deadline) {
    {
        std::lock_guard<std::mutex> lock(attempt->mutex);
        if (attempt->isEnded) return false;
        attempt->asksNumber = true;
    }
    attempt->call.send(Value::Object{{"number", true}});
    std::unique_lock<std::mutex> lock(attempt->mutex);
    attempt->changed.wait_until(lock, deadline, [&attempt] { return attempt->isEnded || attempt->number.has_value(); });
    return !attempt->isEnded && attempt->number.has_value();
}

// Polls every interval the cloud names, five seconds more for each slow_down, until the code is approved; where the cloud
// then asks for the number, sends the one its user typed, once.
void poll(std::shared_ptr<SignIn> attempt, std::string deviceCode, int interval, Clock::time_point deadline) {
    std::optional<int> sent;
    bool isAtOnce = false;
    for (;;) {
        {
            std::unique_lock<std::mutex> lock(attempt->mutex);
            if (!isAtOnce) attempt->changed.wait_for(lock, std::chrono::seconds(interval), [&attempt] { return attempt->isEnded; });
            if (attempt->isEnded) return;
            sent = attempt->number;
        }
        isAtOnce = false;
        if (Clock::now() > deadline) return failSignIn(attempt, said(EXPIRED));
        const CloudAnswer answer = polledNow(deviceCode, sent);
        // A connection lost is the next poll's to try again.
        if (answer.failure) continue;
        if (answer.status == 200) return finishSignIn(answer.json, attempt->call, [attempt] { return endSignIn(attempt); }, [](const std::string &) {});
        const std::string error = textOf(answer.json["error"]);
        if (error == "authorization_pending") continue;
        if (error == "slow_down") {
            interval += SLOW_DOWN_SECONDS;
            continue;
        }
        if (error == "matching_required" && !sent) {
            if (!takeNumber(attempt, deadline)) return failSignIn(attempt, said(EXPIRED));
            isAtOnce = true;
            continue;
        }
        if (error == "access_denied") return failSignIn(attempt, sent ? said(WRONG_NUMBER) : said(DENIED));
        if (error == "expired_token") return failSignIn(attempt, said(EXPIRED));
        return failSignIn(attempt, cloudWords(answer.json, said("crossbind cloud did not finish the sign-in: start again.")));
    }
}

// Whether a page the cloud names is its own, before a phone is sent there.
bool isOwnPage(const std::string &page) {
    const std::string bare = page.substr(0, page.find('?'));
    return bare == TV_PAGE || bare == config().api + "/device" || (!authOrigin().empty() && bare == authOrigin() + "/device");
}

// The code for the page to show, and its QR code's address, as the call's first message; the call answers the account
// once the code is approved.
void started(const std::shared_ptr<SignIn> &attempt, const Failure &failure, int status, const Value &answer) {
    if (failure) return failSignIn(attempt, unreachableCloud(*failure));
    if (status != 200) return failSignIn(attempt, cloudWords(answer, said(NOT_STARTED)));
    const std::string deviceCode = textOf(answer["device_code"]);
    const std::string code = textOf(answer["user_code"]);
    const std::string page = textOf(answer["verification_uri"]);
    const std::string link = textOf(answer["verification_uri_complete"]);
    const int expiresIn = integerOf(answer["expires_in"]).value_or(0);
    if (deviceCode.empty() || code.empty() || expiresIn < 1 || !isOwnPage(page) || !isOwnPage(link)) return failSignIn(attempt, said(NOT_STARTED));
    attempt->call.send(Value::Object{{"code", code}, {"page", page}, {"link", link}});
    const int interval = std::max(integerOf(answer["interval"]).value_or(SLOW_DOWN_SECONDS), LEAST_POLL_SECONDS);
    std::thread(poll, attempt, deviceCode, interval, Clock::now() + std::chrono::seconds(expiresIn)).detach();
}

void start(Call call) {
    auto attempt = std::make_shared<SignIn>(call);
    std::shared_ptr<SignIn> before;
    {
        std::lock_guard<std::mutex> lock(signInMutex);
        before = running;
        running = attempt;
    }
    if (before) failSignIn(before, said("Another sign-in started in this one's place."));
    call.onCancel([attempt] { endSignIn(attempt); });
    const auto done = [attempt](Failure failure, int status, Value answer) { started(attempt, failure, status, answer); };
    if (authOrigin().empty()) {
        const Value::Object body{{"client", "app"}, {"version", config().version}, {"platform", TV}, {"os", config().system}};
        askCloud("POST", "/v1/device/authorize", "", Value(body).json(), done);
    } else {
        askCloud("POST", "/oauth/device_authorization", "", "client_id=crossbind-app&resource=" + escapedValue(config().api) + "&version="
            + escapedValue(config().version) + "&platform=" + TV + "&os=" + escapedValue(config().system), done);
    }
}

// Beside the accounts signed in already, which the store gives first.
void signInWithCode(Call call) {
    withAccount([call](std::optional<Account>, std::string) { start(call); });
}

void signInNumber(Call call) {
    const std::optional<int> number = integerOf(call.options()["number"]);
    if (!number || *number < MATCH_FROM || *number > MATCH_TO) return call.reject("crossbind: preview.signInNumber takes the two digits shown where the code was approved, as 47.");
    std::shared_ptr<SignIn> attempt;
    {
        std::lock_guard<std::mutex> lock(signInMutex);
        attempt = running;
    }
    bool isTaken = false;
    if (attempt) {
        std::lock_guard<std::mutex> lock(attempt->mutex);
        isTaken = attempt->asksNumber && !attempt->number;
        if (isTaken) attempt->number = number;
    }
    if (!isTaken) return call.reject(said(ENDED));
    attempt->changed.notify_all();
    call.resolve();
}

// A call about a TV's code with the token of the account the page chose: done gets the cloud's answer, once it took it.
void askAboutTv(Call call, const std::string &path, Value::Object body, std::function<void(const Value &answer)> done) {
    withTokenOf(textOf(call.options()["account"]), [call, path, body, done](std::string token) {
        if (token.empty()) return call.reject(said(SIGN_IN_AGAIN));
        askCloud("POST", path, token, Value(body).json(), [call, token, done](Failure failure, int status, Value answer) {
            if (failure) return call.reject(unreachableCloud(*failure));
            if (status == 401) return forgetSignIn(token, [call] { call.reject(said(SIGN_IN_AGAIN)); });
            if (status == 404 || status == 400) return call.reject(said(NO_CODE));
            if (status != 200) return call.reject(cloudWords(answer, said(NO_CODE)));
            done(answer);
        });
    });
}

void lookUpTv(Call call) {
    const std::string code = textOf(call.options()["code"]);
    askAboutTv(call, "/v1/device/lookup", {{"user_code", code}}, [call](const Value &answer) {
        call.resolve(Value::Object{{"code", textOf(answer["code"])}, {"label", textOf(answer["label"])}, {"country", textOf(answer["country"])}});
    });
}

void decideTv(Call call) {
    const std::string code = textOf(call.options()["code"]);
    const bool isApproved = call.options()["approve"].asBool(false);
    askAboutTv(call, "/v1/device/approve", {{"user_code", code}, {"approve", isApproved}}, [call](const Value &answer) {
        const std::optional<int> number = integerOf(answer["match"]);
        call.resolve(Value::Object{{"number", number ? Value(*number) : Value()}});
    });
}

}  // namespace

void addCodeFunctions(crossbind::Registry &registry) {
    registry.function("preview.signInWithCode", signInWithCode);
    registry.function("preview.signInNumber", signInNumber);
    // A link brings a TV's code, which an app without Projects takes none of.
    if (!config().hasProjects) return;
    registry.function("preview.lookUpTv", lookUpTv);
    registry.function("preview.decideTv", decideTv);
}

}  // namespace preview
