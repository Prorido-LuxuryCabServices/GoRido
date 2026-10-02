// City + service pages (/services/<service>/<city>): which services get a page per city.
// Used by the page, the internal links and the sitemap builder.
export const CITY_SERVICE_SLUGS = {
  'hourly-city-cabs': 'Hourly cabs',
  'private-group-van-rental': 'Tempo Traveller',
};

export const cityServicePath = (serviceSlug, cityKey) => `/services/${serviceSlug}/${cityKey}`;
