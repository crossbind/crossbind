package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.messaging.FirebaseMessaging
import android.content.pm.PackageManager
import android.Manifest
import android.content.Intent
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

class FirebaseMessagingExtension : Extension {
    override fun onCreate(host: ExtensionHost) {
        val intent = host.activity().intent
        if ((intent.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) opened(intent)
    }

    override fun onNewIntent(host: ExtensionHost, intent: Intent) = opened(intent)

    private fun opened(intent: Intent) {
        val extras = intent.extras ?: return
        val id = extras.getString("google.message_id") ?: extras.getString("gcm.message_id") ?: return
        val data = JSONObject()
        for (key in extras.keySet()) {
            if (key.startsWith("google.") || key.startsWith("gcm.") || key == "from" || key == "collapse_key") continue
            extras.getString(key)?.let { data.put(key, it) }
        }
        PushEvents.publish("onNotificationOpened", JSONObject().put("messageId", id).put("data", data))
        intent.removeExtra("google.message_id")
        intent.removeExtra("gcm.message_id")
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "requestPermission") {
            val permission = Manifest.permission.POST_NOTIFICATIONS
            host.afterAsking(arrayOf(permission)) {
                call.resolve(host.activity().checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED)
            }
            return
        }
        if (function == "onMessage" || function == "onNotificationOpened" || function == "onTokenRefresh") {
            PushEvents.listen(function, call)
            return
        }
        val messaging = FirebaseMessaging.getInstance()
        val task = when (function) {
            "getToken" -> messaging.token
            "subscribe" -> messaging.subscribeToTopic(options.getString("topic"))
            else -> messaging.unsubscribeFromTopic(options.getString("topic"))
        }
        task.addOnCompleteListener {
            if (it.isSuccessful) call.resolve(it.result)
            else call.reject(it.exception?.message ?: "Messaging canceled")
        }
    }
}

// A service may run before there is an activity. Only buffer a bounded, in-memory
// backlog until the first page listener arrives. Never persist a registration token.
private object PushEvents {
    private val listeners = mutableMapOf<String, MutableSet<Extension.Call>>()
    private val pending = mutableMapOf<String, ArrayDeque<Any>>()

    @Synchronized fun listen(event: String, call: Extension.Call) {
        listeners.getOrPut(event) { mutableSetOf() }.add(call)
        call.onCancel { synchronized(this) { listeners[event]?.remove(call) } }
        pending.remove(event)?.forEach { call.send(it) }
    }

    @Synchronized fun publish(event: String, value: Any) {
        val targets = listeners[event]
        if (!targets.isNullOrEmpty()) {
            targets.forEach { it.send(value) }
            return
        }
        val queue = pending.getOrPut(event) { ArrayDeque() }
        if (event == "onTokenRefresh") queue.clear()
        if (queue.size >= 32) queue.removeFirst()
        queue.addLast(value)
    }
}

class CrossbindMessagingService : FirebaseMessagingService() {
    override fun onNewToken(token: String) = PushEvents.publish("onTokenRefresh", token)

    override fun onMessageReceived(message: RemoteMessage) {
        PushEvents.publish("onMessage", JSONObject().put("messageId", message.messageId)
            .put("title", message.notification?.title).put("body", message.notification?.body)
            .put("data", JSONObject(message.data)))
    }
}
