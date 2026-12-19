package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.FirebaseApp
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.SetOptions
import com.google.firebase.firestore.ListenerRegistration

class FirebaseFirestoreExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        FirebaseApp.getInstance()
        val doc = FirebaseFirestore.getInstance().document(options.getString("path"))
        if (function == "onDocument") {
            var watch: ListenerRegistration? = null
            watch = doc.addSnapshotListener { snapshot, failure ->
                try {
                    if (failure != null) throw failure
                    call.send(firebaseOutput(snapshot?.data))
                } catch (error: Exception) {
                    watch?.remove()
                    call.reject(error.message ?: "Firestore watch failed")
                }
            }
            call.onCancel { watch.remove() }
            return
        }
        val task = when (function) {
            "getDocument" -> doc.get()
            "setDocument" -> {
                val data = requireNotNull(firebaseInput(options.getJSONObject("data")))
                if (options.optBoolean("merge")) doc.set(data, SetOptions.merge()) else doc.set(data)
            }
            else -> doc.delete()
        }
        task.addOnCompleteListener {
            if (!it.isSuccessful) call.reject(it.exception?.message ?: "Firestore operation canceled")
            else try {
                call.resolve(firebaseOutput((it.result as? DocumentSnapshot)?.data))
            } catch (error: Exception) { call.reject(error.message ?: "Invalid Firestore data") }
        }
    }
}
