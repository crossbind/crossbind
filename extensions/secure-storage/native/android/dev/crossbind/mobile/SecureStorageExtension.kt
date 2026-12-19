package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.AtomicFile
import java.io.File
import java.security.KeyStore
import java.security.MessageDigest
import java.util.concurrent.Executors
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

class SecureStorageExtension : Extension {
    companion object {
        private const val ALIAS = "dev.crossbind.secure-storage.v1"
        private val worker = Executors.newSingleThreadExecutor()

        private fun key(): SecretKey {
            val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
            (store.getKey(ALIAS, null) as? SecretKey)?.let { return it }
            val generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
            generator.init(KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256).build())
            return generator.generateKey()
        }
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val root = host.activity().noBackupFilesDir
        val name = options.getString("key").toByteArray()
        worker.execute {
            try {
                val id = MessageDigest.getInstance("SHA-256").digest(name).joinToString("") { "%02x".format(it) }
                val file = AtomicFile(File(root, "crossbind-secure-" + id))
                if (function == "removeItem") {
                    file.delete()
                    check(!file.baseFile.exists())
                    return@execute call.resolve(null)
                }
                val cipher = Cipher.getInstance("AES/GCM/NoPadding")
                if (function == "getItem") {
                    if (!file.baseFile.exists()) return@execute call.resolve(null)
                    val bytes = file.readFully()
                    require(bytes.size >= 28)
                    cipher.init(Cipher.DECRYPT_MODE, key(), GCMParameterSpec(128, bytes, 0, 12))
                    cipher.updateAAD(name)
                    return@execute call.resolve(String(cipher.doFinal(bytes, 12, bytes.size - 12), Charsets.UTF_8))
                }
                cipher.init(Cipher.ENCRYPT_MODE, key())
                cipher.updateAAD(name)
                check(cipher.iv.size == 12)
                val bytes = cipher.iv + cipher.doFinal(options.getString("value").toByteArray())
                val stream = file.startWrite()
                try {
                    stream.write(bytes)
                    file.finishWrite(stream)
                } catch (failure: Exception) {
                    file.failWrite(stream)
                    throw failure
                }
                call.resolve(null)
            } catch (_: Exception) { call.reject("Secure storage operation failed") }
        }
    }
}
