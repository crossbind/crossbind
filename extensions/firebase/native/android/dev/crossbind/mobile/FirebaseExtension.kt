package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import android.content.Context
import org.json.JSONObject
import org.json.JSONArray
import com.google.firebase.FirebaseApp
import com.google.firebase.FirebaseOptions

class FirebaseExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val context = host.activity().applicationContext
        if (function == "isInitialized") return call.resolve(hasFirebase(context))
        initializeFirebase(context, options)
        call.resolve(null)
    }
}

internal fun hasFirebase(context: Context) = FirebaseApp.getApps(context).any { it.name == FirebaseApp.DEFAULT_APP_NAME }

internal fun initializeFirebase(context: Context, options: JSONObject) {
    val config = FirebaseOptions.Builder()
        .setApplicationId(options.getString("appId"))
        .setApiKey(options.getString("apiKey"))
        .setProjectId(options.getString("projectId"))
        .setGcmSenderId(options.getString("senderId"))
        .build()
    if (!hasFirebase(context)) FirebaseApp.initializeApp(context, config)
    else require(FirebaseApp.getInstance().options.applicationId == config.applicationId) { "Firebase already initialized with a different app" }
}

// Firebase expects Kotlin collections. A JSONObject passed directly is treated as a custom class.
internal fun firebaseInput(value: Any?): Any? = when (value) {
    JSONObject.NULL, null -> null
    is JSONObject -> value.keys().asSequence().associateWith { firebaseInput(value.get(it)) }
    is JSONArray -> (0 until value.length()).map { firebaseInput(value.get(it)) }
    else -> value
}

internal fun firebaseOutput(value: Any?): Any? = when (value) {
    null, is String, is Boolean -> value
    is Number -> value.also { require(it.toDouble().isFinite()) { "Non-finite Firebase number" } }
    is Map<*, *> -> JSONObject().also { obj ->
        value.forEach { (key, item) -> obj.put(key as String, firebaseOutput(item) ?: JSONObject.NULL) }
    }
    is List<*> -> JSONArray().also { array ->
        value.forEach { array.put(firebaseOutput(it) ?: JSONObject.NULL) }
    }
    else -> throw IllegalArgumentException("Only JSON-compatible Firebase values are supported")
}
