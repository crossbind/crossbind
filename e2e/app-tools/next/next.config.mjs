import crossbind from 'crossbind';

// No output of its own: an app's build is the static export, which crossbind sets. `next dev` would write an AGENTS.md
// into the fixture.
export default crossbind({ agentRules: false });
