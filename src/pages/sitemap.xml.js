// 검색엔진에 제출하는 사이트맵. src/pages 아래 페이지를 자동으로 모읍니다.
const files = import.meta.glob('./*.astro');

export function GET({ site }) {
  const today = new Date().toISOString().slice(0, 10);
  const paths = Object.keys(files)
    .map((f) => f.replace('./', '').replace('.astro', ''))
    .filter((name) => name !== '404')
    .map((name) => (name === 'index' ? '/' : `/${name}/`))
    .sort();
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
