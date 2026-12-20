# Firebase Firestore for iOS and Android

Use a disposable Firestore database with access to the dedicated `crossbind-demo-notes` collection for this client. Leave production rules untouched. Save a draft, read it and listen for an edit from a second client with the same note ID. The cloud preview stays separate from the draft. Delete only the test note you saved. Deletion removes the entire demo document after confirmation.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
