import { TenantMerchant, ServiceItem } from '@/types';

export function generateSalonJsonLd(tenant: TenantMerchant, baseUrl: string = 'https://golokal.in') {
  const salonUrl = tenant.customDomain ? `https://${tenant.customDomain}` : `${baseUrl}/store/${tenant.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${salonUrl}/#salon`,
    name: tenant.businessName,
    description: tenant.tagline,
    url: salonUrl,
    telephone: tenant.phoneNumber,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Credit Card, Debit Card',
    address: {
      '@type': 'PostalAddress',
      streetAddress: tenant.addressLine,
      addressLocality: tenant.locality,
      addressRegion: 'Karnataka',
      postalCode: tenant.pincode,
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: tenant.latitude,
      longitude: tenant.longitude
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: tenant.operatingHours.open,
        closes: tenant.operatingHours.close
      }
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tenant.googleRating.toString(),
      reviewCount: tenant.googleReviewCount.toString(),
      bestRating: '5',
      worstRating: '1'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${tenant.businessName} Service Menu`,
      itemListElement: tenant.categories.map(cat => ({
        '@type': 'OfferCatalog',
        name: cat.name,
        itemListElement: tenant.services
          .filter(s => s.categoryId === cat.id)
          .map(srv => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: srv.name,
              description: srv.description
            },
            price: srv.priceInr.toString(),
            priceCurrency: 'INR'
          }))
      }))
    }
  };
}

export function generateServiceJsonLd(tenant: TenantMerchant, service: ServiceItem, baseUrl: string = 'https://golokal.in') {
  const salonUrl = tenant.customDomain ? `https://${tenant.customDomain}` : `${baseUrl}/store/${tenant.slug}`;
  const serviceUrl = `${salonUrl}/services/${service.slug}`;

  const graph: any[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: salonUrl },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${salonUrl}#services` },
        { '@type': 'ListItem', position: 3, name: service.name, item: serviceUrl }
      ]
    },
    {
      '@type': 'Service',
      '@id': `${serviceUrl}/#service`,
      name: `${service.name} in ${tenant.locality}, ${tenant.city}`,
      provider: {
        '@type': 'BeautySalon',
        name: tenant.businessName,
        url: salonUrl
      },
      serviceType: service.name,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: `${tenant.locality}, ${tenant.city}`
      },
      description: service.description,
      offers: {
        '@type': 'Offer',
        price: service.priceInr.toString(),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        validFrom: '2026-01-01'
      }
    }
  ];

  if (service.faqs && service.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: service.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}
