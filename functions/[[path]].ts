export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  const target = 'https://phone-router-phone.taila03a31.ts.net' +
    url.pathname +
    url.search;

  const forwarded = new Request(target, request);

  const response = await fetch(forwarded, { redirect: 'manual' });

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
