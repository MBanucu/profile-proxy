export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  const target = 'https://phone-router-phone.taila03a31.ts.net' +
    url.pathname +
    url.search;

  const forwarded = new Request(target, request);

  const response = await fetch(forwarded);

  return new Response(response.body, response);
}
