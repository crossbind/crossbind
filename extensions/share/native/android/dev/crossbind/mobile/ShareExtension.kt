package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.core.content.FileProvider
import java.io.File

// A class of its own: Android merges the providers of one class, and an SDK may bring AndroidX's.
class SharedFiles : FileProvider()

class ShareExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val context = host.activity()
        val paths = options.optJSONArray("files")
        val files = List(paths?.length() ?: 0) { uriOf(context, File(paths!!.getString(it))) }
        val intent = Intent(if (files.size > 1) Intent.ACTION_SEND_MULTIPLE else Intent.ACTION_SEND).apply {
            type = typeOf(files.map { context.contentResolver.getType(it)!! })
            if (options.has("text")) putExtra(Intent.EXTRA_TEXT, options.getString("text"))
            if (files.size == 1) putExtra(Intent.EXTRA_STREAM, files[0])
            if (files.size > 1) putParcelableArrayListExtra(Intent.EXTRA_STREAM, ArrayList(files))
            if (files.isNotEmpty()) {
                // The sheet itself shows the files too, and reads only what the clip data grants it.
                clipData = ClipData(null, arrayOf(type), ClipData.Item(files[0])).also { clip -> files.drop(1).forEach { clip.addItem(ClipData.Item(it)) } }
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
        }
        host.startForResult(Intent.createChooser(intent, options.optString("title", ""))) { _, _ -> call.resolve(null) }
    }

    private fun uriOf(context: Context, file: File): Uri {
        require(file.isFile) { "share: no file at $file" }
        return try {
            FileProvider.getUriForFile(context, "${context.packageName}.crossbind.share", file)
        } catch (outside: IllegalArgumentException) {
            throw IllegalArgumentException("share: $file is in neither the app's data nor its cache folder", outside)
        }
    }

    // The type of all the files, by which Android finds the apps that take them.
    private fun typeOf(types: List<String>): String {
        if (types.isEmpty()) return "text/plain"
        val kinds = types.map { it.substringBefore('/') }.distinct()
        return types.distinct().singleOrNull() ?: if (kinds.size == 1) "${kinds[0]}/*" else "*/*"
    }
}
