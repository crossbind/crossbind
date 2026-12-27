/***************************************************************************
 * The multi interface over fetch, for the crossbind WebAssembly build.
 *
 * curl's own engine has no sockets in this build, so a transfer its multi
 * handle ran could never connect. The wasm recipe copies this file to
 * lib/crossbind_fetch_multi.c and includes it from lib/multi.c, where the
 * public calls hand over inside their API guards: a transfer that is added
 * waits in the multi handle's list, and curl_multi_perform() runs each one
 * through curl_easy_perform(), which crossbind_fetch.c sends through fetch.
 *
 * A multi handle's transfers therefore run one after another, in the order
 * they were added, and all of them are done when curl_multi_perform()
 * returns: nothing is under way between two calls. The socket interface
 * (curl_multi_socket_action) and curl_multi_get_handles() are curl's own and
 * know nothing of the list.
 *
 * While a transfer suspends its call, other calls run on the same thread, and
 * a library that keeps a multi handle for each thread, as GDAL does, then uses
 * one handle in several calls. Each of them runs the transfers that no other
 * has begun. curl's guards against recursion know one call only, so they are
 * open during a transfer, and the checks here refuse what they would.
 ***************************************************************************/

#include <emscripten/emscripten.h>

/* crossbind_fetch.c tells what it answers */
int crossbind_waiting_call(void) __attribute__((weak));

#define MULTI_POLL_MS 5

struct crossbind_multi_xfer {
  struct crossbind_multi_xfer *next;
  CURL *easy;
  CURLMsg msg; /* what curl_multi_info_read() hands out */
  int adder; /* the call that added it, 0 when it is not known */
  int runner; /* the call whose curl_multi_perform() began it */
  BIT(begun);
  BIT(done); /* the transfer ran */
  BIT(reported); /* its message was read */
};

static int crossbind_multi_call(void)
{
  return crossbind_waiting_call ? crossbind_waiting_call() : 0;
}

#define UNDER_WAY 1 /* a transfer is */
#define UNDER_WAY_IN_CALL 2 /* `call` runs it, and asks from a callback */
#define UNDER_WAY_FOR_CALL 4 /* `call` added it, or may have */

static int crossbind_multi_busy(struct Curl_multi *multi, int call)
{
  struct crossbind_multi_xfer *xfer;
  int busy = 0;

  for(xfer = multi->crossbind_xfers; xfer; xfer = xfer->next) {
    if(!xfer->begun || xfer->done)
      continue;
    busy |= UNDER_WAY;
    if(xfer->runner == call)
      busy |= UNDER_WAY_IN_CALL;
    if(!xfer->adder || xfer->adder == call)
      busy |= UNDER_WAY_FOR_CALL;
  }
  return busy;
}

static bool crossbind_multi_is_busy(CURLM *m)
{
  struct Curl_multi *multi = m;

  return GOOD_MULTI_HANDLE(multi) && crossbind_multi_busy(multi, 0);
}

static CURLMcode crossbind_multi_add(struct Curl_multi *multi, CURL *easy)
{
  struct crossbind_multi_xfer **link = &multi->crossbind_xfers;
  int call = crossbind_multi_call();
  struct crossbind_multi_xfer *xfer;

  if(crossbind_multi_busy(multi, call) & UNDER_WAY_IN_CALL)
    return CURLM_RECURSIVE_API_CALL;
  for(; *link; link = &(*link)->next) {
    if((*link)->easy == easy)
      return CURLM_ADDED_ALREADY;
  }
  xfer = curlx_calloc(1, sizeof(*xfer));
  if(!xfer)
    return CURLM_OUT_OF_MEMORY;
  xfer->easy = easy;
  xfer->adder = call;
  *link = xfer;
  return CURLM_OK;
}

/* As in curl, a handle the multi handle does not hold is fine to remove. One
   that is under way is not. */
static CURLMcode crossbind_multi_remove(struct Curl_multi *multi, CURL *easy)
{
  struct crossbind_multi_xfer **link = &multi->crossbind_xfers;

  for(; *link; link = &(*link)->next) {
    if((*link)->easy == easy) {
      struct crossbind_multi_xfer *xfer = *link;

      if(xfer->begun && !xfer->done)
        return CURLM_RECURSIVE_API_CALL;
      *link = xfer->next;
      curlx_free(xfer);
      break;
    }
  }
  return CURLM_OK;
}

static CURLMcode crossbind_multi_perform(struct Curl_multi *multi,
                                         int *running_handles)
{
  struct Curl_mapi_stack callstack = multi->callstack;
  int call = crossbind_multi_call();
  struct crossbind_multi_xfer *xfer;

  if(crossbind_multi_busy(multi, call) & UNDER_WAY_IN_CALL)
    return CURLM_RECURSIVE_API_CALL;
  for(xfer = multi->crossbind_xfers; xfer; xfer = xfer->next) {
    if(xfer->begun)
      continue;
    xfer->begun = TRUE;
    xfer->runner = call;
  }
  for(xfer = multi->crossbind_xfers; xfer; xfer = xfer->next) {
    if(!xfer->begun || xfer->done || xfer->runner != call)
      continue;
    xfer->msg.msg = CURLMSG_DONE;
    xfer->msg.easy_handle = xfer->easy;
    multi->callstack.count = 0;
    xfer->msg.data.result = curl_easy_perform(xfer->easy);
    multi->callstack = callstack;
    xfer->done = TRUE;
  }
  /* what another call began before this one could */
  while(crossbind_multi_busy(multi, call) & UNDER_WAY_FOR_CALL) {
    if(!call)
      return CURLM_RECURSIVE_API_CALL;
    multi->callstack.count = 0;
    emscripten_sleep(MULTI_POLL_MS);
    multi->callstack = callstack;
  }
  if(running_handles)
    *running_handles = 0;
  return CURLM_OK;
}

/* Nothing is under way between two calls, so there is nothing to wait for. */
static CURLMcode crossbind_multi_wait(int *numfds)
{
  if(numfds)
    *numfds = 0;
  return CURLM_OK;
}

/* The next finished transfer's message, and how many more wait to be read. */
static CURLMsg *crossbind_multi_info_read(struct Curl_multi *multi,
                                          int *msgs_in_queue)
{
  struct crossbind_multi_xfer *xfer;
  CURLMsg *msg = NULL;

  for(xfer = multi->crossbind_xfers; xfer; xfer = xfer->next) {
    if(!xfer->done || xfer->reported)
      continue;
    if(msg) {
      ++*msgs_in_queue;
      continue;
    }
    xfer->reported = TRUE;
    msg = &xfer->msg;
  }
  return msg;
}

static void crossbind_multi_forget(struct Curl_multi *multi)
{
  while(multi->crossbind_xfers) {
    struct crossbind_multi_xfer *xfer = multi->crossbind_xfers;

    multi->crossbind_xfers = xfer->next;
    curlx_free(xfer);
  }
}
