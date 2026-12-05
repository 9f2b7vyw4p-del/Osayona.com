export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/notes*" || url.pathname.startsWith("/notes/") || url.pathname === "/cv*" || url.pathname.startsWith("/cv/")) {
      const targetUrl = new URL(request.url);
      targetUrl.hostname = "www.osayona.com";

      const forwardedRequest = new Request(targetUrl.toString(), request);
      return fetch(forwardedRequest);
    }

    return env.ASSETS.fetch(request);
  },
};