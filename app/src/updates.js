import { updater } from '@crossbind/extension-updater/page';

// Called once the page shows and the app's functions answer it: an update of the page that does not say so in time is
// taken back. A newer page shows from the app's next start on, as this one is in use.
export async function takeUpdate({ ready, check, install } = updater) {
    await ready();
    try {
        if (await check()) await install({ restart: false });
    } catch (error) {
        // Offline, or no update is out for this version of the app. The next start asks again.
        console.info(error.message);
    }
}
