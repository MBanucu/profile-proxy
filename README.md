# profile-proxy

Cloudflare Pages Function that proxies requests to the Tailscale URL for is-a.dev.

## Function

\`functions/[[path]]\`.ts — forwards all requests to \`https://phone-router-phone.taila03a31.ts.net\`, passing through the method, headers, pathname, search params, and body.

## Deployment

Deploy via Cloudflare Pages. The project URL will be \`https://<project>.pages.dev\`.

## is-a.dev CNAME

Once the Pages project exists, update the CNAME in \`is-a-dev/register\` (\`domains/michaelbanucu.json\`) from \`michaelbanucu-profile-proxy.netlify.app\` to \`<project>.pages.dev\`.
