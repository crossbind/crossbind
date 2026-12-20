# RevenueCat for iOS and Android

Use [RevenueCat Test Store](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store). Attach a test product to an entitlement and add a package for it to the current offering. Enter the public Test Store SDK key on the device or copy `.env.example` to `.env.local` and fill it in before building.

Start listening for customer changes, log in with a test user ID and choose a package. Try a canceled purchase and then a successful one. Check the entitlement, refresh access, restore purchases and log out. Stop the listener and check that subsequent changes no longer add customer events.

[Run the mobile services app](../../README.md)
