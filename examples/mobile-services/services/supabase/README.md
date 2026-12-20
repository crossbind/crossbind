# Supabase for iOS and Android

Use an HTTPS test project and a publishable key. Enter them on the device or copy `.env.example` to `.env.local` and fill it in before building. Keep service keys out of the app. Check the displayed host before entering a test account’s email and password.

Sign in, reopen the app and reconnect to the same project to check session restoration through native secure storage. For the data demo, use a test `public.notes` table with `id` and `title` columns, access policies for the test account and Realtime enabled. Read the notes and start listening. Edit a note from another client, then read again. Stop the listener or sign out on this device. The demo only reads the table.

[Run the mobile services app](../../README.md)
