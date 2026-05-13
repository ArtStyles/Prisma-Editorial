import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";
import {
  getAllArticles,
  getAuthorSummaries,
  getCategorySummaries,
  getSeriesSummaries,
  getTopicSummaries,
} from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/articulos",
    "/autores",
    "/categorias",
    "/sobre-nosotros",
    "/contacto",
    "/politica-editorial",
    "/politica-de-privacidad",
    "/terminos-y-condiciones",
  ];

  const staticEntries = routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  const articleEntries = getAllArticles().map((article) => ({
    url: `${siteConfig.url}/articulos/${article.slug}`,
    lastModified: new Date(article.publishedAt),
  }));

  const authorEntries = getAuthorSummaries().map((author) => ({
    url: `${siteConfig.url}/autores/${author.slug}`,
    lastModified: author.latestArticle
      ? new Date(author.latestArticle.updatedAt)
      : new Date(),
  }));

  const categoryEntries = getCategorySummaries().map((category) => ({
    url: `${siteConfig.url}/categorias/${category.slug}`,
    lastModified: category.latestArticle
      ? new Date(category.latestArticle.updatedAt)
      : new Date(),
  }));

  const topicEntries = getTopicSummaries().map((topic) => ({
    url: `${siteConfig.url}/temas/${topic.slug}`,
    lastModified: topic.latestArticle ? new Date(topic.latestArticle.updatedAt) : new Date(),
  }));

  const seriesEntries = getSeriesSummaries().map((series) => ({
    url: `${siteConfig.url}/series/${series.slug}`,
    lastModified: series.latestArticle
      ? new Date(series.latestArticle.updatedAt)
      : new Date(),
  }));

  return [
    ...staticEntries,
    ...articleEntries,
    ...authorEntries,
    ...categoryEntries,
    ...topicEntries,
    ...seriesEntries,
  ];
}
