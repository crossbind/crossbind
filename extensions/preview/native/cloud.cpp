// What the extension asks crossbind cloud, the app's token in every call that needs one, which no page sees: the sign-in
// in one pass, the account's list, signing out, the account's deletion, a compile and a snapshot's removal.
#include "preview.h"

#include <chrono>
#include <condition_variable>
#include <memory>
#include <mutex>
#include <thread>

#if defined(_WIN32) || (defined(__linux__) && !defined(__ANDROID__))
#define PREVIEW_RETURNS_TO_LOOPBACK 1
#endif

namespace preview {
namespace {

using crossbind::Call;

constexpr std::size_t MAX_BODY_BYTES = 1024 * 1024;
constexpr std::size_t MOST_ADDRESSES = 4;
// The verifier's bytes and the state's, each 43 characters of base64url, as crossbind cloud takes them.
constexpr std::size_t DRAWN_BYTES = 32;
// As long as crossbind cloud keeps a browser's sign-in for the app.
constexpr int SIGN_IN_SECONDS = 1800;
// Where the page returns on iOS, macOS and Android: the system's sheet takes it on Apple's, a link hands it over on
// Android. Windows and Linux take it on the loopback.
const std::string SCHEME_RETURN = "dev.crossbind.lab://signed-in";
const std::string EXPIRED = "The sign-in ran out after 30 minutes. Start again.";
const std::string ENDED = "This sign-in has ended. Start again in crossbind.";
const std::string NOT_THIS_ONE = "The page came back with another sign-in's code. Start again.";
const std::string UNDER_WAY = "This sign-in is under way in crossbind.";
const std::string CANCELLED = "The sign-in was cancelled. You can close this tab.";
const std::string REPLACED = "Another sign-in started in this one's place.";
const std::string NO_LIST = "Projects needs the network to read your account's list.";
const std::string SIGN_IN_TO_COMPILE = "Sign in to compile your own C++ and Rust. The samples run as they are.";
const std::string SIGN_IN_TO_DELETE = "Sign in again to delete your account.";

// A cloud on this machine is a test's: its sheet is one of its own, which asks its user nothing first.
bool isOnThisMachine() { return config().api.rfind("http://127.0.0.1:", 0) == 0 || config().api.rfind("http://localhost:", 0) == 0; }

// A sign-in under way: its call, the verifier its challenge is of and the state it drew, both before its page is
// given; its page; whether a sheet of the system's may show it; whether its code is being traded; and on Windows and Linux
// what closes the port its return comes to.
struct SignIn {
    explicit SignIn(Call call) : call(std::move(call)), verifier(toBase64url(randomBytes(DRAWN_BYTES))), state(toBase64url(randomBytes(DRAWN_BYTES))) {}

    const Call call;
    const std::string verifier;
    const std::string state;
    std::string redirect;
    std::mutex mutex;
    std::condition_variable changed;
    bool isEnded = false;
    bool hasSheet = false;
    bool isTrading = false;
    std::string page;
    std::function<void()> closeLoopback;
};

std::mutex signInMutex;
std::shared_ptr<SignIn> running;

std::shared_ptr<SignIn> runningSignIn() {
    std::lock_guard<std::mutex> lock(signInMutex);
    return running;
}

// Ends the sign-in, once: whether this call ended it, whose caller then answers its call. Its sheet closes, where one
// shows, and its port.
bool endSignIn(const std::shared_ptr<SignIn> &attempt) {
    std::function<void()> closeLoopback;
    bool hadSheet = false;
    {
        std::lock_guard<std::mutex> lock(attempt->mutex);
        if (attempt->isEnded) return false;
        attempt->isEnded = true;
        hadSheet = attempt->hasSheet;
        closeLoopback = std::move(attempt->closeLoopback);
    }
    attempt->changed.notify_all();
    {
        std::lock_guard<std::mutex> lock(signInMutex);
        if (running == attempt) running.reset();
    }
    if (closeLoopback) closeLoopback();
    if (hadSheet) closeSignInPage();
    return true;
}

void failSignIn(const std::shared_ptr<SignIn> &attempt, const std::string &words) {
    if (endSignIn(attempt)) attempt->call.reject(words);
}

// The page's return, traded with the sign-in's verifier for the app's token, which the system's store keeps; one at a
// time, as a browser may send it twice. told gets the words of how it ended, which the loopback's page shows.
void trade(const std::shared_ptr<SignIn> &attempt, const Returned &returned, std::function<void(const std::string &words)> told) {
    std::optional<std::string> refused;
    {
        std::lock_guard<std::mutex> lock(attempt->mutex);
        if (attempt->isEnded) refused = said(ENDED);
        else if (attempt->isTrading) refused = said(UNDER_WAY);
        else attempt->isTrading = true;
    }
    if (refused) return told(*refused);
    const Value::Object body{{"code", returned.code}, {"code_verifier", attempt->verifier}, {"client", "app"}, {"version", config().version},
        {"platform", config().platform}, {"os", config().system}};
    const bool managed = !authOrigin().empty();
    const std::string form = "grant_type=authorization_code&client_id=crossbind-app&code=" + escapedValue(returned.code)
        + "&code_verifier=" + escapedValue(attempt->verifier) + "&redirect_uri=" + escapedValue(attempt->redirect)
        + "&resource=" + escapedValue(config().api) + "&version=" + escapedValue(config().version)
        + "&platform=" + escapedValue(config().platform) + "&os=" + escapedValue(config().system);
    askCloud("POST", managed ? "/oauth/token" : "/v1/app/token", "", managed ? form : Value(body).json(), [attempt, told](Failure failure, int status, Value answer) {
        const auto failed = [&attempt, &told](const std::string &words) {
            told(words);
            failSignIn(attempt, words);
        };
        if (failure) return failed(unreachableCloud(*failure));
        if (status != 200) return failed(cloudWords(answer, said("crossbind cloud did not finish the sign-in: start again.")));
        finishSignIn(answer, attempt->call, [attempt] { return endSignIn(attempt); }, told);
    });
}

// A return that carries the sign-in's state, as the app drew it for this sign-in alone: its proof.
std::optional<Returned> returnOf(const std::shared_ptr<SignIn> &attempt, const std::string &query) {
    std::optional<Returned> returned = returnedOf(query);
    if (!returned || !isSameSecret(returned->state, attempt->state) || returned->issuer != escapedValue(authOrigin())) return std::nullopt;
    return returned;
}

// Whether the return is of this sign-in whose user pressed Cancel on the page, which ends it with null.
bool isCancelled(const std::shared_ptr<SignIn> &attempt, const std::string &query) {
    const std::optional<std::string> state = cancelledState(query);
    if (!state || !isSameSecret(*state, attempt->state)) return false;
    if (endSignIn(attempt)) attempt->call.resolve();
    return true;
}

// The sheet's answer on iOS and macOS: the address the page returned to; none as its user closed the sheet, which ends
// the sign-in with null; or why it failed.
void sheetReturned(const std::shared_ptr<SignIn> &attempt, Failure failure, std::optional<std::string> returned) {
    if (failure) return failSignIn(attempt, *failure);
    if (!returned) {
        if (endSignIn(attempt)) attempt->call.resolve();
        return;
    }
    const std::string query = signedInQuery(*returned).value_or("");
    if (isCancelled(attempt, query)) return;
    const std::optional<Returned> back = returnOf(attempt, query);
    if (!back) return failSignIn(attempt, said(NOT_THIS_ONE));
    trade(attempt, *back, [](const std::string &) {});
}

#if defined(PREVIEW_RETURNS_TO_LOOPBACK)
// A return to the loopback, which the browser waits on for the page of how it ended: one of no sign-in under way, or of
// another, ends nothing, and the port takes the next.
void loopbackReturned(const std::weak_ptr<SignIn> &weak, const std::string &query, const Answer &answer) {
    const std::shared_ptr<SignIn> attempt = weak.lock();
    if (!attempt) return answer(said(ENDED));
    if (isCancelled(attempt, query)) return answer(said(CANCELLED));
    const std::optional<Returned> back = returnOf(attempt, query);
    if (!back) return answer(said(NOT_THIS_ONE));
    trade(attempt, *back, answer);
}
#endif

// Waits out the sign-in: one still under way after the cloud's half hour ends.
void waitOut(std::shared_ptr<SignIn> attempt) {
    std::unique_lock<std::mutex> lock(attempt->mutex);
    if (attempt->changed.wait_for(lock, std::chrono::seconds(SIGN_IN_SECONDS), [&attempt] { return attempt->isEnded; })) return;
    lock.unlock();
    failSignIn(attempt, said(EXPIRED));
}

// The sign-in in one pass (RFC 8252): the call's first message is { page }, crossbind cloud's page for it, with the S256
// challenge of its verifier, its state and the way back, which preview.openSignInPage shows; the call answers the
// account once the page returns with a code for that state, which it trades with the verifier.
void startSignIn(Call call) {
    auto attempt = std::make_shared<SignIn>(call);
    std::shared_ptr<SignIn> before;
    {
        std::lock_guard<std::mutex> lock(signInMutex);
        before = running;
        running = attempt;
    }
    if (before) failSignIn(before, said(REPLACED));
    call.onCancel([attempt] { endSignIn(attempt); });
    std::string back = SCHEME_RETURN;
#if defined(PREVIEW_RETURNS_TO_LOOPBACK)
    try {
        const Listener listener = listenOnLoopback([weak = std::weak_ptr<SignIn>(attempt)](std::string query, Answer answer) { loopbackReturned(weak, query, answer); });
        back = "http://127.0.0.1:" + std::to_string(listener.port) + "/signed-in";
        bool isEnded = false;
        {
            std::lock_guard<std::mutex> lock(attempt->mutex);
            isEnded = attempt->isEnded;
            if (!isEnded) attempt->closeLoopback = listener.close;
        }
        if (isEnded) return listener.close();
    } catch (const std::exception &error) {
        return failSignIn(attempt, said("crossbind cannot wait for the sign-in on this device's loopback: {reason}", {{"reason", error.what()}}));
    }
#endif
    sha256(attempt->verifier, [attempt, back](Failure failure, std::string digest) {
        if (failure) return failSignIn(attempt, said("crossbind could not start the sign-in: {reason}", {{"reason", *failure}}));
        const std::string issuer = authOrigin();
        const std::string start = issuer.empty() ? config().api + "/app/sign-in?"
            : issuer + "/oauth/authorize?client_id=crossbind-app&response_type=code&resource=" + escapedValue(config().api) + "&";
        const std::string page = start + "code_challenge_method=S256&code_challenge=" + toBase64url(digest) + "&state="
                                 + attempt->state + "&redirect_uri=" + escapedValue(back) + "&ui_locales=" + wordsLanguage();
        {
            std::lock_guard<std::mutex> lock(attempt->mutex);
            if (attempt->isEnded) return;
            attempt->redirect = back;
            attempt->page = page;
        }
        attempt->call.send(Value::Object{{"page", page}});
        std::thread(waitOut, attempt).detach();
    });
}

// Beside the accounts signed in already, which the store gives first.
void signIn(Call call) {
    withAccount([call](std::optional<Account>, std::string) { startSignIn(call); });
}

// The page of the sign-in under way, shown as the platform shows it; on iOS and macOS the sheet's answer goes to that
// sign-in.
void openPage(Call call) {
    const std::shared_ptr<SignIn> attempt = runningSignIn();
    std::string page;
    if (attempt) {
        std::lock_guard<std::mutex> lock(attempt->mutex);
        page = attempt->page;
        attempt->hasSheet = !page.empty();
    }
    if (page.empty()) {
        call.reject("No sign-in is under way: start one first.");
        return;
    }
    openSignInPage(page, isOnThisMachine(), [call](Failure failure) {
        if (failure) call.reject(*failure);
        else call.resolve();
    }, [weak = std::weak_ptr<SignIn>(attempt)](Failure failure, std::optional<std::string> returned) {
        if (const std::shared_ptr<SignIn> attempt = weak.lock()) sheetReturned(attempt, std::move(failure), std::move(returned));
    });
}

void signOut(Call call) {
    withAccount([call](std::optional<Account> account, std::string token) {
        if (!account) {
            call.resolve(Value::Object{{"revoked", true}});
            return;
        }
        // Signing out signs out on the device whatever the cloud answers, and says so where the token could not go.
        askCloud("DELETE", "/v1/token", token, "", [call, token](Failure failure, int status, Value) {
            const bool isRevoked = !failure && (status == 204 || status == 401);
            forgetSignIn(token, [call, isRevoked] {
                if (isRevoked) call.resolve(Value::Object{{"revoked", true}});
                else call.resolve(Value::Object{{"revoked", false}, {"message", said("The token could not be revoked. Sign it out on your account's page, under Devices.")}});
            });
        });
    });
}

// The words of a deletion asked signed out, or answered so: an app without Projects names none of them.
std::string signedOutDeletion() { return config().hasProjects ? signedOutWords() : said(SIGN_IN_TO_DELETE); }

void deleteAccount(Call call) {
    withAccount([call](std::optional<Account> account, std::string token) {
        if (!account) {
            call.reject(signedOutDeletion());
            return;
        }
        askCloud("DELETE", "/v1/account", token, "", [call, token, id = account->id, name = account->name](Failure failure, int status, Value answer) {
            if (failure) {
                call.reject(said("Deleting your account needs the network."));
                return;
            }
            if (status == 401) {
                forgetSignIn(token, [call] { call.reject(signedOutDeletion()); });
                return;
            }
            if (status != 204) {
                call.reject(cloudWords(answer, said("crossbind cloud did not delete the account: try again.")));
                return;
            }
            forgetAccount(id);
            forgetSignIn(token, [call, name] { call.resolve(Value::Object{{"message", said("{account} is deleted, with its tokens, sessions and snapshots.", {{"account", name}})}}); });
        });
    });
}

// A session as the page sees it in the list: no key, and of a dev server the address the app asks first.
Value shownSession(const Session &session) {
    Value::Object shown{{"id", session.id}, {"source", session.source}, {"project", Value::Object{{"name", session.projectName}}},
        {"createdAt", session.createdAt}};
    if (session.source == "dev") {
        shown.emplace_back("on", session.addresses.front());
    } else {
        const std::optional<int> opened = openedVersion(session.id);
        shown.emplace_back("version", session.version);
        shown.emplace_back("opened", opened ? Value(*opened) : Value());
    }
    return Value(std::move(shown));
}

Value signedOutList() { return Value::Object{{"account", Value()}, {"sessions", Value::Array{}}, {"message", signedOutWords()}}; }

void sessions(Call call) {
    const bool picker = call.options()["workspace"].isString();
    const std::string workspace = textOf(call.options()["workspace"]);
    withAccount([call, picker, workspace](std::optional<Account> account, std::string token) {
        if (!account) {
            call.resolve(signedOutList());
            return;
        }
        std::string path = "/v1/sessions";
        if (picker) path += "?organizations=1&workspace=" + escapedValue(workspace);
        askCloud("GET", path, token, "", [call, token, account, picker, workspace](Failure failure, int status, Value answer) {
            if (failure) {
                call.reject(said(NO_LIST));
                return;
            }
            if (status == 401) {
                forgetSignIn(token, [call] { call.resolve(signedOutList()); });
                return;
            }
            const std::string selected = textOf(answer["workspace"]);
            const bool personal = selected.empty();
            if (status != 200 || (!personal && selected != workspace) || !answer[personal ? "sessions" : "entries"].isArray()) {
                call.reject(cloudWords(answer, said(NO_LIST)));
                return;
            }
            std::vector<Session> found;
            Value::Array shown;
            if (personal) {
                for (const Value &item : answer["sessions"].asArray()) {
                    const std::optional<Session> session = sessionOf(item);
                    if (!session) continue;
                    shown.push_back(shownSession(*session));
                    found.push_back(*session);
                }
            } else {
                // No session keys in this catalog. A check creates a private session for this device.
                for (const Value &item : answer["entries"].asArray()) {
                    const std::string id = textOf(item["id"]);
                    const std::string name = textOf(item["name"]);
                    const int version = integerOf(item["version"]).value_or(0);
                    if (id.empty() || !isListedName(name) || version < 1 || !item["shared"].isBool()) continue;
                    shown.emplace_back(Value::Object{{"id", id}, {"workspace", selected}, {"source", "snapshot"},
                        {"project", Value::Object{{"name", name}}}, {"version", version}, {"shared", item["shared"].asBool()},
                        {"createdAt", textOf(item["createdAt"])}});
                }
            }
            keepList(token, found);
            Value::Object result{{"account", Value::Object{{"id", account->id}, {"name", account->name}}},
                {"message", personal && found.empty() ? Value(emptyListWords(account->name)) : Value()}, {"sessions", Value(std::move(shown))}};
            if (picker) {
                Value::Array organizations;
                if (answer["organizations"].isArray()) {
                    for (const Value &row : answer["organizations"].asArray()) {
                        const std::string id = textOf(row["id"]);
                        const std::string name = textOf(row["name"]);
                        if (!id.empty() && isListedName(name)) organizations.emplace_back(Value::Object{
                            {"id", id}, {"name", name}, {"role", textOf(row["role"])}});
                    }
                }
                result.emplace_back("organizations", Value(std::move(organizations)));
                result.emplace_back("workspace", selected);
            }
            call.resolve(Value(std::move(result)));
        });
    });
}

// The playground's compile with the app's token, answered as the cloud answers: its status, then its answer's members.
// A token the cloud no longer takes, as of an account deleted or signed out everywhere elsewhere, signs the device out,
// as a list read so does.
void compile(Call call) {
    std::string body;
    try {
        body = Value(Value::Object{{"files", call.options()["files"]}, {"packages", call.options()["packages"]}}).json();
    } catch (const std::exception &) {
        call.reject("crossbind: preview.compile takes { files, packages } as JSON.");
        return;
    }
    if (body.size() > MAX_BODY_BYTES) {
        call.reject("crossbind: a compile sends 1 MiB at most.");
        return;
    }
    withAccount([call, body](std::optional<Account> account, std::string token) {
        if (!account) {
            call.reject(said(SIGN_IN_TO_COMPILE));
            return;
        }
        askCloud("POST", "/playground/compile", token, body, [call, token](Failure failure, int status, Value answer) {
            if (failure) {
                call.reject(said("Compiling needs the network. The samples run as they are."));
                return;
            }
            if (status == 401) {
                forgetSignIn(token, [call] { call.reject(said(SIGN_IN_TO_COMPILE)); });
                return;
            }
            Value::Object compiled{{"status", status}};
            if (answer.isObject()) {
                for (const auto &[name, value] : answer.asObject()) {
                    if (name == "status") compiled.front().second = value;
                    else compiled.emplace_back(name, value);
                }
            }
            call.resolve(Value(std::move(compiled)));
        });
    });
}

// A snapshot of the account's list, as preview.sessions() gave it, removed from crossbind cloud.
void removeSnapshot(Call call) {
    const std::string id = textOf(call.options()["session"]);
    const std::optional<Session> session = isSessionId(id) ? listed(id) : std::nullopt;
    if (!session || session->source != "snapshot") {
        call.reject("crossbind: preview.removeSnapshot removes a snapshot of the list preview.sessions() gave last.");
        return;
    }
    withAccount([call, id](std::optional<Account> account, std::string token) {
        if (!account) {
            call.reject(signedOutWords());
            return;
        }
        askCloud("DELETE", "/v1/snapshots/" + id, token, "", [call, id](Failure failure, int status, Value answer) {
            if (failure) {
                call.reject(said("Removing a snapshot needs the network."));
                return;
            }
            if (status != 204 && status != 404) {
                call.reject(cloudWords(answer, said("crossbind cloud did not remove the snapshot: try again.")));
                return;
            }
            dropListed(id);
            endPreview(said("This snapshot is no longer on your account's list."), id);
            if (status == 404) call.reject(said("This snapshot is no longer on your account's list."));
            else call.resolve();
        });
    });
}

}  // namespace

std::string authOrigin() {
    if (config().api == "https://api.crossbind.dev") return "https://auth.crossbind.dev";
    if (config().api == "https://api-staging.crossbind.dev") return "https://auth-staging.crossbind.dev";
    return {};
}

std::string unreachableCloud(const std::string &failure) { return said("crossbind cannot reach crossbind cloud: {reason}", {{"reason", failure}}); }

void finishSignIn(const Value &answer, Call call, std::function<bool()> end, std::function<void(const std::string &words)> told) {
    const std::string token = textOf(answer["access_token"]);
    const Account account{textOf(answer["account"]["id"]), textOf(answer["account"]["name"])};
    if (token.empty() || account.id.empty() || account.name.empty()) {
        const std::string words = said("crossbind cloud signed the app in with an answer it cannot read: start again.");
        told(words);
        if (end()) call.reject(words);
        return;
    }
    if (!end()) {
        told(said(ENDED));
        askCloud("DELETE", "/v1/token", token, "", [](Failure, int, Value) {});
        return;
    }
    keepSignIn(account, token, [call, account, told](bool isKept, std::vector<std::string> dropped) {
        for (const std::string &old : dropped) askCloud("DELETE", "/v1/token", old, "", [](Failure, int, Value) {});
        told(said("Signed in to crossbind as {account}. You can close this tab.", {{"account", account.name}}));
        call.resolve(Value::Object{{"account", Value::Object{{"id", account.id}, {"name", account.name}}}, {"keyring", isKept}});
    });
}

void askCloud(const std::string &method, const std::string &path, const std::string &token, const std::string &body,
    std::function<void(Failure failure, int status, Value answer)> done) {
    crossbind::Request::Headers headers{{"Accept", "application/json"}};
    if (!token.empty()) headers.emplace_back("Authorization", "Bearer " + token);
    const bool oauth = path.rfind("/oauth/", 0) == 0;
    if (!body.empty()) headers.emplace_back("Content-Type", oauth ? "application/x-www-form-urlencoded" : "application/json");
    try {
        crossbind::fetch(method, (oauth ? authOrigin() : config().api) + path, headers, body, [done](Failure failure, crossbind::FetchResponse response) {
            if (failure) {
                done(failure, 0, {});
                return;
            }
            Value answer;
            try {
                if (!response.body.empty()) answer = parseJson(response.body);
            } catch (const std::exception &) {
                // An answer that is no JSON is told by its status alone.
            }
            done(std::nullopt, response.status, std::move(answer));
        });
    } catch (const std::exception &error) {
        done(std::string(error.what()), 0, {});
    }
}

std::optional<Session> sessionOf(const Value &value) {
    Session session;
    session.id = textOf(value["id"]);
    session.source = textOf(value["source"]);
    session.projectId = textOf(value["project"]["id"]);
    session.projectName = textOf(value["project"]["name"]);
    session.key = textOf(value["key"]);
    session.protocol = integerOf(value["protocol"]).value_or(0);
    session.createdAt = textOf(value["createdAt"]);
    session.workspace = textOf(value["organization"]["id"]);
    session.organization = textOf(value["organization"]["name"]);
    session.entry = textOf(value["entry"]);
    if (!session.workspace.empty() && (session.source != "snapshot" || !isListedName(session.organization) || session.entry.empty())) return std::nullopt;
    if (!isSessionId(session.id) || !isSessionId(session.projectId) || !isKey(session.key) || session.protocol < 1) return std::nullopt;
    if (session.source == "snapshot") {
        session.version = integerOf(value["version"]).value_or(0);
        if (session.version < 1) return std::nullopt;
        return session;
    }
    if (session.source != "dev" || !value["addresses"].isArray()) return std::nullopt;
    for (const Value &address : value["addresses"].asArray()) session.addresses.push_back(textOf(address));
    if (session.addresses.empty() || session.addresses.size() > MOST_ADDRESSES) return std::nullopt;
    return session;
}

std::string cloudWords(const Value &answer, const std::string &otherwise) {
    const std::string description = textOf(answer["error_description"]);
    if (!description.empty()) return description;
    const std::string error = textOf(answer["error"]);
    return error.empty() ? otherwise : error;
}

bool takeSignInLink(const std::string &url) {
    const std::optional<std::string> query = signedInQuery(url);
    if (!query) return false;
    // A return of no sign-in under way, or of another, is dropped: the state the app drew for each is its proof.
    const std::shared_ptr<SignIn> attempt = runningSignIn();
    if (attempt && isCancelled(attempt, *query)) return true;
    const std::optional<Returned> back = attempt ? returnOf(attempt, *query) : std::nullopt;
    if (back) trade(attempt, *back, [](const std::string &) {});
    return true;
}

void addCloudFunctions(crossbind::Registry &registry) {
    registry.function("preview.signIn", signIn);
    registry.function("preview.openSignInPage", openPage);
    registry.function("preview.signOut", signOut);
    registry.function("preview.deleteAccount", deleteAccount);
    if (config().hasProjects) registry.function("preview.sessions", sessions);
    registry.function("preview.compile", compile);
    if (config().hasProjects) registry.function("preview.removeSnapshot", removeSnapshot);
}

}  // namespace preview
