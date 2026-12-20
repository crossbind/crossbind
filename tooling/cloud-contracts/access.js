// Existing grants and workspace access, as advertised to clients.
export const roles = ['admin', 'developer', 'viewer'];
export const scopes = ['usage:read', 'builds:read', 'builds:write', 'artifacts:read', 'snapshots:read', 'snapshots:write'];
export const WORKFLOW = /^[\w.-]+\/[\w.-]+\/\.github\/workflows\/[\w.-]+\.ya?ml@refs\/heads\/[\w./-]+$/;

export const callback = 'https://chatgpt.com/connector_platform_oauth_redirect';
export const client = 'crossbind-chatgpt';
export const studioScopes = ['apps:read', 'apps:write', 'apps:create', 'apps:build'];
export const grants = ['authorization_code', 'refresh_token'];

export const protectedResource = (origin, resource) => ({ resource, authorization_servers: [origin], scopes_supported: studioScopes, bearer_methods_supported: ['header'] });
export const authorizationServer = (origin, cloud) => ({
    issuer: origin, authorization_endpoint: cloud + '/oauth/authorize', token_endpoint: origin + '/oauth/token',
    registration_endpoint: origin + '/oauth/register', revocation_endpoint: origin + '/oauth/revoke',
    response_types_supported: ['code'], grant_types_supported: grants, scopes_supported: studioScopes,
    code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], authorization_response_iss_parameter_supported: true,
});
export const registration = () => ({ client_id: client, redirect_uris: [callback], token_endpoint_auth_method: 'none', grant_types: grants, response_types: ['code'], scope: studioScopes.join(' ') });
