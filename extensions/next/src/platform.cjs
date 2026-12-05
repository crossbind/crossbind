// A preview's page under Turbopack reads the device's platform as it runs: Next writes a define's value as JSON alone,
// so a source that reads the platform gets the code that reads it instead.
const PLATFORM_READ = /\bprocess\.env\.CROSSBIND_APP_PLATFORM\b/g;

module.exports = function platformLoader(source) {
    return source.replace(PLATFORM_READ, this.getOptions().platform);
};
