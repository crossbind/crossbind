# Adjust for iOS and Android

Enter a test app token and leave the environment in sandbox. Production is an explicit choice that can send live attribution data. Start Adjust, enter a test event token and track a conversion. Disable collection and check that the event control is unavailable. Enable collection to try again. Restart the app to choose another environment.

Enter settings on the device or copy `.env.example` to `.env.local` before building. Only prefill values safe to ship in an app. Starting the SDK may transmit data. Use fictional examples and check delivery in the provider dashboard.

[Run the mobile services app](../../README.md)
