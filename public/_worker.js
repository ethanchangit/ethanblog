// Cloudflare Pages advanced-mode Worker. The site is one page:
// - cn. and www. go to https://ethanchang.io/
// - every old path (articles, projects, /about, /dashboard ...) goes home with a 301
// - the home page and its static files are served as built
const CANONICAL = 'ethanchang.io';
const FILES = /^\/(?:_astro\/|favicon\.(?:svg|ico)$|og-default\.svg$|robots\.txt$|sitemap\.txt$)/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === `www.${CANONICAL}` || url.hostname === `cn.${CANONICAL}`) {
      return Response.redirect(`https://${CANONICAL}/`, 301);
    }
    if (url.pathname === '/' || FILES.test(url.pathname)) return env.ASSETS.fetch(request);
    return Response.redirect(`${url.origin}/`, 301);
  },
};
