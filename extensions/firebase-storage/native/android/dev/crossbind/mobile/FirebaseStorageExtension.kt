package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.FirebaseApp
import android.util.Base64
import com.google.firebase.storage.FirebaseStorage
import com.google.firebase.storage.StorageMetadata

class FirebaseStorageExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        FirebaseApp.getInstance()
        val store = FirebaseStorage.getInstance("gs://" + options.getString("bucket"))
        val file = store.reference.child(options.getString("path"))
        val task = when (function) {
            "upload" -> {
                val bytes = Base64.decode(options.getString("base64"), Base64.NO_WRAP)
                require(bytes.size <= 4 * 1024 * 1024) { "Upload exceeds 4 MiB" }
                val metadata = StorageMetadata.Builder()
                    .setContentType(options.optString("contentType", "application/octet-stream")).build()
                file.putBytes(bytes, metadata).also { upload -> call.onCancel { upload.cancel() } }
            }
            "getDownloadURL" -> file.downloadUrl
            else -> file.delete()
        }
        task.addOnCompleteListener {
            if (!it.isSuccessful) call.reject(it.exception?.message ?: "Storage operation canceled")
            else call.resolve(if (function == "getDownloadURL") it.result.toString() else null)
        }
    }
}
