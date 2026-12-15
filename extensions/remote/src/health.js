// Some hosts require the server's own token for discovery. Reject a redirect before sending any project data.
try {
    const response = await fetch(process.argv[2] + '/v1/health', { headers: { authorization: 'Bearer ' + process.env.CROSSBIND_REMOTE_TOKEN }, redirect: 'error', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const { role, image } = await response.json();
    process.stdout.write(JSON.stringify({ role, image }));
} catch (error) {
    console.error('crossbind: cannot reach ' + process.argv[2] + ' (' + error.message + ').');
    process.exitCode = 1;
}
