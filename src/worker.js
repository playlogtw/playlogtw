// PlayLogTW Worker: old-site URLs return 410 Gone so search engines
// drop them from the index; www redirects to the apex domain.
// Everything else is served from the Astro static assets.
const OLD_PREFIXES = ['/game/', '/guide/', '/trending/', '/risk-management/', '/image/'];
const OLD_FILES = new Set(['/nav.js']);

const GONE_HTML = `<!doctype html>
<html lang="zh-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>頁面已移除｜PlayLogTW</title>
</head>
<body>
<h1>這個頁面已移除</h1>
<p>PlayLogTW 已改版，舊內容不再提供。</p>
<p><a href="/">前往 PlayLogTW 首頁</a> · <a href="/review/zh-TW/">台灣平台評測總覽</a></p>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.playlogtw.com') {
      url.hostname = 'playlogtw.com';
      return Response.redirect(url.toString(), 301);
    }

    const path = url.pathname;
    if (OLD_FILES.has(path) || OLD_PREFIXES.some((prefix) => path.startsWith(prefix))) {
      return new Response(GONE_HTML, {
        status: 410,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'x-robots-tag': 'noindex, nofollow',
          'cache-control': 'public, max-age=3600',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
