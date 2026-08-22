import React, { useEffect } from 'react';

const SEO = ({
  title = "GoRido | Car Rental & Intercity Mobility Solutions",
  description = "Book premium outstation cabs, hourly city car rentals, and airport transfers with GoRido. Transparent per-km pricing, verified chauffeurs, and instant online booking.",
  keywords = "car rental, outstation cabs, airport taxi, hourly car hire, GoRido, chauffeur drive, luxury car rental, self drive",
  canonical,
  schema
}) => {
  useEffect(() => {
    // Set page title
    document.title = title ? `${title} | GoRido` : "GoRido | Car Rental & Mobility Solutions";

    // Set meta tags
    const updateMetaTag = (name, content, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:site_name', 'GoRido', 'property');
    updateMetaTag('twitter:card', 'summary_large_image', 'name');
    updateMetaTag('twitter:title', title, 'name');
    updateMetaTag('twitter:description', description, 'name');

    // Canonical link
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }

    // JSON-LD Structured Data Schema
    if (schema) {
      let script = document.querySelector('#gorido-schema-jsonld');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('id', 'gorido-schema-jsonld');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    }

    return () => {
      const script = document.querySelector('#gorido-schema-jsonld');
      if (script) script.remove();
    };
  }, [title, description, keywords, canonical, schema]);

  return null;
};

export default SEO;
