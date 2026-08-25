import React, { useEffect } from 'react';

const defaultTitle = 'GoRido | Car Rental, Outstation Cabs & Airport Transfers';
const defaultDescription =
  'Book verified outstation cabs, hourly city car rentals, and airport transfers with GoRido. Instant dynamic price calculation, zero hidden fees, and verified chauffeurs.';
const defaultKeywords =
  'car rental, outstation cabs, airport taxi, hourly car hire, GoRido, chauffeur drive, one way taxi, intercity cab service, luxury car rental, self drive';
const defaultImage = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200';

const SEO = ({
  title,
  description = defaultDescription,
  keywords = defaultKeywords,
  image = defaultImage,
  canonical,
  noindex = false,
  schema,
  breadcrumbs = null,
}) => {
  useEffect(() => {
    // 1. Page Title
    const formattedTitle = title ? `${title} | GoRido` : defaultTitle;
    document.title = formattedTitle;

    // Helper to create or update meta tag
    const updateMetaTag = (name, content, attribute = 'name') => {
      if (!content) return;
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to create or update link tag
    const updateLinkTag = (rel, href) => {
      if (!href) return;
      let link = document.querySelector(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    const currentUrl = canonical || (typeof window !== 'undefined' ? window.location.href.split('?')[0] : 'https://gorido.com');

    // 2. Standard Meta Tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag(
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    );

    // 3. OpenGraph / Facebook
    updateMetaTag('og:title', formattedTitle, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:url', currentUrl, 'property');
    updateMetaTag('og:image', image, 'property');
    updateMetaTag('og:site_name', 'GoRido Mobility', 'property');
    updateMetaTag('og:locale', 'en_IN', 'property');

    // 4. Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image', 'name');
    updateMetaTag('twitter:title', formattedTitle, 'name');
    updateMetaTag('twitter:description', description, 'name');
    updateMetaTag('twitter:image', image, 'name');

    // 5. Canonical URL
    updateLinkTag('canonical', currentUrl);

    // 6. JSON-LD Structured Data Schema Generation
    const schemasToInject = [];

    // Base organization schema
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'AutoRental',
      name: 'GoRido Car Rental & Mobility',
      url: 'https://gorido.com',
      logo: 'https://gorido.com/assets/logo.svg',
      telephone: '+919108670001',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '#9, B7, Local Shopping Complex, D6, Sector D, Vasant Kunj',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        postalCode: '110070',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://www.facebook.com/rajshekharsocial/',
        'https://www.instagram.com/gorido_car_rental/',
        'https://x.com/GoRidoCarRental',
      ],
    };
    schemasToInject.push(orgSchema);

    // Breadcrumbs Schema
    if (breadcrumbs && Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.url.startsWith('http') ? item.url : `https://gorido.com${item.url}`,
        })),
      };
      schemasToInject.push(breadcrumbSchema);
    }

    // Custom passed Schema (can be object or array)
    if (schema) {
      if (Array.isArray(schema)) {
        schemasToInject.push(...schema);
      } else {
        schemasToInject.push(schema);
      }
    }

    let scriptTag = document.querySelector('#gorido-schema-jsonld');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      scriptTag.setAttribute('id', 'gorido-schema-jsonld');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(schemasToInject.length === 1 ? schemasToInject[0] : schemasToInject);

    return () => {
      const script = document.querySelector('#gorido-schema-jsonld');
      if (script) script.remove();
    };
  }, [title, description, keywords, image, canonical, noindex, schema, breadcrumbs]);

  return null;
};

export default SEO;
