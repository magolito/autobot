#!/usr/bin/env python3
"""Search-engine files: sitemap.xml, robots.txt, and the structured data block in index.html.
Run after changing the FAQ on the home page:  python3 tools/build_seo.py"""
import re, json, html, datetime, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://autobot.trading'
PAGES = ['/', '/results', '/plans']
today = datetime.date.today().isoformat()

# sitemap: each page in English and Spanish, each pointing at the other
urls = []
for p in PAGES:
    en, es = SITE + p, SITE + p + '?lang=es'
    alts = (f'    <xhtml:link rel="alternate" hreflang="en" href="{en}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="es" href="{es}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="x-default" href="{en}"/>\n')
    for u in (en, es):
        urls.append(f'  <url>\n    <loc>{u}</loc>\n    <lastmod>{today}</lastmod>\n{alts}  </url>\n')
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + ''.join(urls) + '</urlset>\n')
(ROOT / 'robots.txt').write_text('User-agent: *\nAllow: /\nDisallow: /.netlify/\n\nSitemap: ' + SITE + '/sitemap.xml\n')

# structured data from the page's own FAQ, so the two can never disagree
src = (ROOT / 'index.html').read_text()
strip = lambda s: html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s))).strip()
faq = [(strip(q), strip(a)) for q, a in re.findall(r'<div class="faq-q"[^>]*>(.*?)<span class="faq-icon">.*?<div class="faq-a">(.*?)</div>', src, re.S)]
assert len(faq) >= 5, 'FAQ not found'
graph = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'Organization', '@id': SITE + '/#org', 'name': 'AutoBot', 'url': SITE + '/', 'logo': SITE + '/og-image.jpg',
     'description': 'Automated, trend-following crypto trading that runs inside the client\'s own exchange account.'},
    {'@type': 'WebSite', '@id': SITE + '/#site', 'url': SITE + '/', 'name': 'AutoBot', 'inLanguage': ['en', 'es'], 'publisher': {'@id': SITE + '/#org'}},
    {'@type': 'FAQPage', '@id': SITE + '/#faq', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]},
]}
block = '<!-- seo:ld -->\n<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False) + '</script>\n<!-- /seo:ld -->'
if '<!-- seo:ld -->' in src:
    src = re.sub(r'<!-- seo:ld -->.*?<!-- /seo:ld -->', lambda m: block, src, flags=re.S)
else:
    src = src.replace('<script src="i18n.js"></script>', block + '\n<script src="i18n.js"></script>', 1)
(ROOT / 'index.html').write_text(src)
print('sitemap, robots, structured data:', len(faq), 'FAQ entries')
