export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  const target = 'https://phone-router-phone.taila03a31.ts.net' +
    url.pathname +
    url.search;

  // Forward the request to the Tailscale origin, but drop the public Host
  // header so the Worker fetch uses the origin hostname.
  const headers = new Headers(request.headers);
  headers.delete('host');
  const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
  const forwarded = new Request(target, {
    method: request.method,
    headers,
    body: hasBody ? request.body : undefined,
    redirect: 'manual'
  });

  const response = await fetch(forwarded);

  if ([301, 302, 303, 307, 308].includes(response.status)) {
    const location = response.headers.get('Location');
    if (location && location.startsWith('https://phone-router-phone.taila03a31.ts.net')) {
      const newUrl = new URL(location);
      const rewritten = newUrl.pathname + newUrl.search;
      return new Response(null, {
        status: response.status,
        headers: {
          Location: rewritten,
          'Cache-Control': 'no-store'
        }
      });
    }
  }

  return new Response(response.body, response);
}
