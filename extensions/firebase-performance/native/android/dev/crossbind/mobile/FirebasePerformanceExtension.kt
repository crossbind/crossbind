package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.FirebaseApp
import com.google.firebase.perf.FirebasePerformance
import com.google.firebase.perf.metrics.Trace

class FirebasePerformanceExtension : Extension {
    private val traces = mutableMapOf<String, Trace>()

    override fun onDestroy(host: ExtensionHost) {
        traces.values.forEach { it.stop() }
        traces.clear()
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        FirebaseApp.getInstance()
        val sdk = FirebasePerformance.getInstance()
        if (function == "setEnabled") {
            sdk.isPerformanceCollectionEnabled = options.getBoolean("enabled")
            return call.resolve(null)
        }
        val name = options.getString("name")
        when (function) {
            "startTrace" -> {
                check(!traces.containsKey(name)) { "Trace already started" }
                traces[name] = sdk.newTrace(name).also { it.start() }
            }
            "stopTrace" -> checkNotNull(traces.remove(name)) { "Trace not found" }.stop()
            else -> checkNotNull(traces[name]) { "Trace not found" }
                .incrementMetric(options.getString("metric"), options.getLong("value"))
        }
        call.resolve(null)
    }
}
