import { portfolio } from '../data/portfolio';
import { safeHttpUrl } from '../data/validation';
export function GET(){const url=safeHttpUrl(portfolio.siteUrl);const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${url?`<url><loc>${escape(url)}</loc></url>`:''}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});}
