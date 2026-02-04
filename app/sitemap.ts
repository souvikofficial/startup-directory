import { MetadataRoute } from 'next'

import { slugify } from '@/lib/slug'
import { getStartups } from '@/lib/startups'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const startups = await getStartups()
  const baseUrl = 'https://startup-directory.example.com'

  const sectors = Array.from(new Set(startups.map((startup) => startup.sector)))
  const hqs = Array.from(new Set(startups.map((startup) => startup.hq)))

  const startupUrls = startups.map((startup) => ({
    url: `${baseUrl}/startups/${startup.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const sectorUrls = sectors.map((sector) => ({
    url: `${baseUrl}/startups/sector/${slugify(sector)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const hqUrls = hqs.map((hq) => ({
    url: `${baseUrl}/startups/hq/${slugify(hq)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/startups`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/startups/top-funded`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...sectorUrls,
    ...hqUrls,
    ...startupUrls,
  ]
}
