// Regenerates the route, city and blog sitemaps in public/ from the same data the pages use,
// so every URL in the sitemap is a real page. Run: node scripts/build-sitemaps.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_ROUTES, ROUTE_CITIES_BY_STATE, cityPagePath } from '../src/data/routeCatalog.js';
import { AIRPORTS, airportPath } from '../src/data/airportPages.js';
import { CITY_SERVICE_SLUGS, cityServicePath } from '../src/data/cityServices.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(here, '..', 'public');
const SITE = 'https://gorido.in';
const today = new Date().toISOString().slice(0, 10);

const url = (loc, priority, changefreq = 'weekly') =>
  `  <url><loc>${SITE}${loc}</loc><lastmod>${today}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
const urlset = (lines) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lines.join('\n')}\n</urlset>\n`;

// Routes: the airports page plus every outstation route page, shortest trips first
const routes = [url('/airports', '0.9'), ...[...ALL_ROUTES].sort((a, b) => a.km - b.km).map((r) => url(`/route/${r.slug}`, '0.8'))];
fs.writeFileSync(path.join(pub, 'sitemap-routes.xml'), urlset(routes));

// Cities: the state directory plus one page per pickup city
const cities = [url('/our-presence', '0.8'), ...Object.values(ROUTE_CITIES_BY_STATE).flat().map((key) => url(cityPagePath(key), '0.8'))];
fs.writeFileSync(path.join(pub, 'sitemap-cities.xml'), urlset(cities));

// City + service pages: hourly cabs and Tempo Traveller in every pickup city
const cityServices = Object.keys(CITY_SERVICE_SLUGS).flatMap((slug) =>
  Object.values(ROUTE_CITIES_BY_STATE)
    .flat()
    .map((key) => url(cityServicePath(slug, key), '0.7'))
);
fs.writeFileSync(path.join(pub, 'sitemap-city-services.xml'), urlset(cityServices));

// Airports: one page per airport
const airports = AIRPORTS.map((a) => url(airportPath(a.code), '0.8'));
fs.writeFileSync(path.join(pub, 'sitemap-airports.xml'), urlset(airports));

// Blogs: the built-in articles in Blog.jsx (posts added from the admin panel live in the database)
const blogSource = fs.readFileSync(path.join(here, '..', 'src', 'pages', 'Blog.jsx'), 'utf8');
const articleIds = [...blogSource.matchAll(/^\s{4}id: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
const blogs = [url('/blog', '0.7'), ...articleIds.map((id) => url(`/blog/${id}`, '0.6', 'monthly'))];
fs.writeFileSync(path.join(pub, 'sitemap-blogs.xml'), urlset(blogs));

// Index
const parts = ['pages', 'services', 'routes', 'cities', 'city-services', 'airports', 'blogs'];
fs.writeFileSync(
  path.join(pub, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${parts
    .map((p) => `  <sitemap><loc>${SITE}/sitemap-${p}.xml</loc><lastmod>${today}</lastmod></sitemap>`)
    .join('\n')}\n</sitemapindex>\n`
);

console.log(
  `sitemaps: ${routes.length} route, ${cities.length} city, ${cityServices.length} city+service, ${airports.length} airport, ${blogs.length} blog URLs`
);
