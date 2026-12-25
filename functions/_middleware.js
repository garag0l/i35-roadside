// Send visitors (and Google) from the old *.pages.dev address to the real domain.
export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  if (url.hostname.endsWith('.pages.dev')) {
    url.hostname = 'i35roadside.com';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return ctx.next();
}
