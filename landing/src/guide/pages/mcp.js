import { MCP_URL as server } from '../../data.js';

export default {
    slug: 'mcp',
    title: 'MCP for assistants',
    description: 'Connect ChatGPT, Claude, Cursor or VS Code to crossbind Cloud with the Model Context Protocol (MCP).',
    lede: 'Copy the full server URL, including `/mcp`. Choose OAuth and sign in at `auth.crossbind.dev`.',
    blocks: [
        { type: 'code', file: 'URL', code: server },
        { type: 'h2', id: 'setup', text: 'Add the server' },
        { type: 'p', text: '[ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) · Plugins → + → Add custom MCP server' },
        { type: 'p', text: '[Claude](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) · Customize → Connectors → Add → Custom → Web' },
        { type: 'p', text: 'Enter `crossbind` and the server URL. Your workspace may require an administrator to add it.' },
        { type: 'p', text: 'For [Cursor](https://cursor.com/guides/coding-agent-mcp) or [VS Code](https://code.visualstudio.com/docs/agents/reference/mcp-configuration), merge the matching entry into your project settings and start the server.' },
        { type: 'code', file: '.cursor/mcp.json', code: JSON.stringify({ mcpServers: { crossbind: { url: server } } }, null, 4) },
        { type: 'code', file: '.vscode/mcp.json', code: JSON.stringify({ servers: { crossbind: { type: 'http', url: server } } }, null, 4) },
        { type: 'h2', id: 'access', text: 'Choose access' },
        { type: 'p', text: 'Check the account and return address. For a new app, allow editing only apps created through this connection. For an existing app, choose read or edit. Reading includes source code.' },
        { type: 'callout', title: 'Who can open an app', text: 'No link opens an app to someone who is signed out. You open it in crossbind Lab, or in a browser on its page in crossbind Cloud, which the members of its organization can open too. Android packaging needs separate approval.' },
        { type: 'h2', id: 'examples', text: 'Try a request' },
        { type: 'code', file: 'prompt', code: 'Create an offline shopping list with checkboxes, then open it in crossbind Lab.' },
        { type: 'code', file: 'prompt', code: 'List the apps you can access. Summarize the latest version of my shopping list without editing it.' },
        { type: 'h2', id: 'tools', text: 'Available tools' },
        { type: 'p', text: 'Tools depend on your permissions. Account usage requires access to all apps. Where Android packaging is enabled, you sign the app yourself, or send it to Google Play from the chat and crossbind signs it.' },
        {
            type: 'table',
            head: ['Access level', 'MCP tools'],
            rows: [
                ['Read apps', '`list_apps`, `read_files`, `list_versions`, `get_listing`, `check_store_setup`'],
                ['Read Android jobs', '`list_jobs`, `get_job`, `get_handoff`, `get_google_play_upload`'],
                ['Account usage', '`get_app_usage`'],
                ['Create apps', '`create_app`'],
                ['Edit apps', '`apply_changes`, `restore_version`, `open_in_lab`'],
                ['Prepare Android packages', '`prepare_handoff`, `send_to_google_play`, `start_google_play_upload`'],
            ],
        },
        { type: 'p', text: 'To change access, disconnect the assistant in [Connected assistants](https://cloud.crossbind.dev/connect) and reconnect.' },
    ],
};
