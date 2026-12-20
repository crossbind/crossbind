# LiveKit for iOS and Android

Use a test room's WSS server and enter a short-lived participant token on the device. Generate tokens on your server and keep the API secret there. Join from a second client with a distinct participant identity. Try receiving media first, enable playback if needed and leave. Rejoin with a fresh token and choose whether to publish microphone audio or camera video. These options require device permissions and publishing grants. Use a device with media capture support. Leaving or hiding the page disconnects the room.

Enter the settings on the device or copy `.env.example` to `.env.local` before building. Only prefill values safe to ship in a client app.

[Run the mobile services app](../../README.md)
