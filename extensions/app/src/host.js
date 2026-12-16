import appLicenseRows from './actions/appLicenses.js';
import { bundle } from './actions/buildApp.js';

export default Object.freeze({
    bundle: (...args) => bundle(...args),
    licenseRows: appLicenseRows,
});
