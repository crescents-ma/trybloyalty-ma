export function GET() {
  const body = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://trybloyalty.ma/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
