import { during } from './utils/session.js';
import appLicenseRows from './actions/appLicenses.js';
import { bundle } from './actions/buildApp.js';

export default options => Object.freeze({
    bundle: (...args) => bundle(...args),
    licenseRows: (platform, api) => during(api, options, () => appLicenseRows(platform, api)),
});
