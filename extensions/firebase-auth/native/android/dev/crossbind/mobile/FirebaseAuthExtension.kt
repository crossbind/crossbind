package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.google.android.gms.tasks.Task

class FirebaseAuthExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val auth = FirebaseAuth.getInstance()
        when (function) {
            "signOut" -> { auth.signOut(); call.resolve(null) }
            "getCurrentUser" -> call.resolve(auth.currentUser?.summary())
            "getIdToken" -> {
                val user = auth.currentUser ?: return call.reject("No signed-in user")
                user.getIdToken(false).answer(call) { it.token }
            }
            "signInAnonymously" -> auth.signInAnonymously().answer(call) { it.user?.summary() }
            "signIn" -> auth.signInWithEmailAndPassword(options.getString("email"), options.getString("password")).answer(call) { it.user?.summary() }
            "createUser" -> auth.createUserWithEmailAndPassword(options.getString("email"), options.getString("password")).answer(call) { it.user?.summary() }
        }
    }
}

private fun FirebaseUser.summary() = JSONObject().put("uid", uid)
    .put("anonymous", isAnonymous).put("email", email ?: JSONObject.NULL)

private fun <T> Task<T>.answer(call: Extension.Call, result: (T) -> Any?) {
    addOnCompleteListener {
        if (it.isSuccessful) call.resolve(result(it.result))
        else call.reject(it.exception?.message ?: "Authentication canceled")
    }
}
