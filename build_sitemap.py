# Builds idx-listings-sitemap-<site>.xml from ids-<site>.json (listing detail URLs only; public data).
import json, sys, datetime
from xml.sax.saxutils import escape
for site in sys.argv[1:]:
    d = json.load(open(f'ids-{site}.json'))
    day = d['collected'][:10]
    rows = ''.join(f'<url><loc>{escape(f"https://www.{site}/listing?id={i}")}</loc><lastmod>{day}</lastmod><changefreq>daily</changefreq></url>' for i in d['ids'])
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + rows + '</urlset>\n'
    open(f'idx-listings-sitemap-{site}.xml', 'w').write(xml)
    print(site, len(d['ids']), 'urls', len(xml), 'bytes')
