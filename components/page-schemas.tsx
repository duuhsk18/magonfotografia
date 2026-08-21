/**
 * Schema para páginas de eventos individuais
 * Uso: Nos diretórios [slug] de eventos
 */

export function EventSchema({
  title,
  description,
  date,
  location,
  image,
  slug,
}: {
  title: string
  description: string
  date?: string
  location?: string
  image?: string
  slug: string
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: title,
    description: description,
    url: `https://www.magonfotografia.com.br/eventos/${slug}`,
    image: image,
    startDate: date,
    location: location || 'São Carlos, SP',
    organizer: {
      '@type': 'Organization',
      name: 'Magon Fotografia',
      url: 'https://www.magonfotografia.com.br',
    },
    eventStatus: 'EventScheduled',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

/**
 * Schema para galerias / portfolio (ImageGallery + CreativeWork)
 */
export function GallerySchema({
  title,
  description,
  image,
  datePublished,
  slug,
  category,
}: {
  title: string
  description: string
  image?: string
  datePublished?: string
  slug: string
  category: string
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    description: description,
    image: image,
    url: `https://www.magonfotografia.com.br/galerias/${slug}`,
    datePublished: datePublished,
    creator: {
      '@type': 'Person',
      name: 'Eduardo Magon',
      jobTitle: 'Fotógrafo & Diretor Visual',
    },
    workExample: {
      '@type': 'MediaObject',
      name: title,
      contentUrl: image,
      description: `${category} — ${description}`,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

/**
 * Schema para serviços específicos
 */
export function ServiceSchema({
  serviceName,
  description,
  priceFrom,
}: {
  serviceName: string
  description: string
  priceFrom?: string
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Magon Fotografia',
      url: 'https://www.magonfotografia.com.br',
    },
    areaServed: [
      { '@type': 'City', name: 'São Carlos' },
      { '@type': 'State', name: 'São Paulo' },
    ],
    ...(priceFrom && {
      offers: {
        '@type': 'PriceSpecification',
        priceCurrency: 'BRL',
        price: priceFrom,
        eligibleQuantity: {
          '@type': 'QuantitativeValue',
          minValue: 1,
        },
      },
    }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
