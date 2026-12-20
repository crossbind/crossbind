-- The Android app ID an app's owner chose. Fixed once a bundle of the app is approved for signing (worker/app-id.js).
ALTER TABLE projects ADD COLUMN app_id TEXT;
