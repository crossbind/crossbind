package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.Manifest
import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager

class LocalNotificationsExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val context = host.activity().applicationContext
        val notifications = context.getSystemService(NotificationManager::class.java)
        if (function == "requestPermission") {
            host.afterAsking(arrayOf(Manifest.permission.POST_NOTIFICATIONS)) {
                call.resolve(notifications.areNotificationsEnabled())
            }
            return
        }
        val id = options.getString("id")
        val alarms = context.getSystemService(AlarmManager::class.java)
        val intent = Intent(context, LocalNotificationReceiver::class.java).setIdentifier(id)
        if (function == "cancel") {
            PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_NO_CREATE or PendingIntent.FLAG_IMMUTABLE)?.let {
                alarms.cancel(it)
                it.cancel()
            }
            notifications.cancel(id, 0)
            return call.resolve(null)
        }
        check(notifications.areNotificationsEnabled()) { "Notification permission required" }
        val at = options.getLong("at")
        require(at > System.currentTimeMillis()) { "Notification must be scheduled in the future" }
        intent.putExtra("title", options.getString("title")).putExtra("body", options.getString("body"))
        val alarm = PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarm)
        call.resolve(null)
    }
}

class LocalNotificationReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val id = intent.identifier ?: return
        if (context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return
        val notifications = context.getSystemService(NotificationManager::class.java)
        val channel = "crossbind.reminders"
        notifications.createNotificationChannel(NotificationChannel(channel, "Reminders", NotificationManager.IMPORTANCE_DEFAULT))
        val launch = context.packageManager.getLaunchIntentForPackage(context.packageName) ?: return
        val open = PendingIntent.getActivity(context, 0, launch, PendingIntent.FLAG_IMMUTABLE)
        val icon = context.applicationInfo.icon.takeIf { it != 0 } ?: android.R.drawable.ic_dialog_info
        val notification = Notification.Builder(context, channel)
            .setContentTitle(intent.getStringExtra("title")).setContentText(intent.getStringExtra("body"))
            .setSmallIcon(icon).setAutoCancel(true).setContentIntent(open).build()
        notifications.notify(id, 0, notification)
    }
}
