import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog/posts'
import { getAllProjects } from '@/lib/projects/projects'
import { getAllTechnicalPosts, getAvailableTechnicalTags } from '@/lib/blog-technology/posts'

const SITE_URL = 'https://eliasperez.com.ar'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/technical-blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  const postRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const projectRoutes: MetadataRoute.Sitemap = getAllProjects().map((project) => ({
    url: `${SITE_URL}/portfolio/proyectos/${project.slug}`,
    lastModified: new Date(`${project.year}-01-01T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: project.featured ? 0.8 : 0.7,
  }))

  const technicalPostRoutes: MetadataRoute.Sitemap = getAllTechnicalPosts().map((post) => ({
    url: `${SITE_URL}/technical-blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const technicalTagRoutes: MetadataRoute.Sitemap = getAvailableTechnicalTags().map((tag) => ({
    url: `${SITE_URL}/technical-blog/tags/${encodeURIComponent(tag)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.5,
  }))

  return [...staticRoutes, ...postRoutes, ...projectRoutes, ...technicalPostRoutes, ...technicalTagRoutes]
}
