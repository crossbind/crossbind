// A page's platform under Turbopack: Next writes a define's value as JSON alone, so a source that reads the platform gets
// the code that says it instead.
const PLATFORM_READ = /\bprocess\.env\.CROSSBIND_PLATFORM\b/g;

module.exports = function platformLoader(source) {
    return source.replace(PLATFORM_READ, this.getOptions().platform);
};
