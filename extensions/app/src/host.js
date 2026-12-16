import appLicenseRows from './actions/appLicenses.js';
import { bundle } from './actions/buildApp.js';
import { appApi, appTargets, previewApi } from './integration/appApi.js';
import { resolveAppPageApi } from './utils/resolveAppHost.js';

export default Object.freeze({
    bundle: (...args) => bundle(...args),
    appTargets,
    appApi,
    previewApi,
    pageApi: resolveAppPageApi,
    licenseRows: appLicenseRows,
});
