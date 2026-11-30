import { portfolio } from '../data/portfolio';
import { safeHttpUrl } from '../data/validation';
export function GET() { const url=safeHttpUrl(portfolio.siteUrl);return new Response(url?`User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml',url).href}\n`:'User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}}); }
