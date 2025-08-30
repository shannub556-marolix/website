import { Metadata } from 'next';
import { SEOData } from '../../types';

export function generateSEO(data: SEOData): Metadata {
  const {
    title,
    description,
    keywords = [],
    image = '/og-image.jpg',
    url,
    type = 'website'
  } = data;

  // Map 'product' type to 'website' for OpenGraph compatibility
  const openGraphType = type === 'product' ? 'website' : type;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: 'Innovatech Solutions',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: openGraphType,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function generateStructuredData(data: {
  type: 'organization' | 'website' | 'article' | 'service';
  [key: string]: string | object;
}) {
  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': data.type,
  };

  switch (data.type) {
    case 'organization':
      return {
        ...baseStructuredData,
        name: 'Innovatech Solutions',
        url: 'https://innovatech.com',
        logo: 'https://innovatech.com/logo.png',
        description: 'Empowering businesses with cutting-edge technology solutions',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '123 Innovation Drive',
          addressLocality: 'San Francisco',
          addressRegion: 'CA',
          postalCode: '94105',
          addressCountry: 'US',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+1-555-123-4567',
          contactType: 'customer service',
          email: 'hello@innovatech.com',
        },
        sameAs: [
          'https://linkedin.com/company/innovatech-solutions',
          'https://twitter.com/innovatech',
          'https://facebook.com/innovatechsolutions',
        ],
      };

    case 'website':
      return {
        ...baseStructuredData,
        name: 'Innovatech Solutions',
        url: 'https://innovatech.com',
        description: 'Professional technology solutions and consulting services',
      };

    case 'service':
      return {
        ...baseStructuredData,
        name: data.name,
        description: data.description,
        provider: {
          '@type': 'Organization',
          name: 'Innovatech Solutions',
        },
        areaServed: 'Worldwide',
        serviceType: data.serviceType,
      };

    default:
      return baseStructuredData;
  }
}
