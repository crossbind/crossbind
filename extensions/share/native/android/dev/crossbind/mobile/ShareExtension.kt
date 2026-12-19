package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.content.Intent

class ShareExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, options.getString("text"))
        }
        host.activity().startActivity(Intent.createChooser(intent, options.optString("title", "")))
        call.resolve(null)
    }
}
