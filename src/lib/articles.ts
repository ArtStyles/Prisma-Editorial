import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

import { authors } from "@/data/authors";
import { siteCategories } from "@/data/site";
import type {
  Article,
  ArticleFrontmatter,
  ArticleSeries,
  ArticleSummary,
  ArticleTag,
  Author,
  AuthorSummary,
  CategorySummary,
  SeriesSummary,
  TableOfContentsItem,
  TaggedArticleMatch,
  TopicSummary,
} from "@/types/article";

const articlesDirectory = path.join(process.cwd(), "content", "articles");
const inlineAdMarker = "<!--ad-inline-->";

let cachedArticles: Article[] | null = null;

function toStableSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toTag(label: string): ArticleTag {
  return {
    slug: toStableSlug(label),
    label,
  };
}

function toSeries(series: ArticleFrontmatter["series"]): ArticleSeries | undefined {
  if (!series?.name) {
    return undefined;
  }

  return {
    slug: toStableSlug(series.name),
    name: series.name,
    description: series.description,
  };
}

function toSummary(article: Article): ArticleSummary {
  return {
    slug: article.slug,
    title: article.title,
    description: article.description,
    excerpt: article.excerpt,
    category: article.category,
    categorySlug: article.categorySlug,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    coverImage: article.coverImage,
    imageAlt: article.imageAlt,
    featured: article.featured,
    popular: article.popular,
    authorSlug: article.authorSlug,
    author: article.author,
    readTime: article.readTime,
    wordCount: article.wordCount,
    tags: article.tags,
    series: article.series,
  };
}

function markdownToHtml(markdown: string) {
  return String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeStringify)
      .processSync(markdown),
  );
}

function extractText(node: unknown): string {
  if (!node || typeof node !== "object") {
    return "";
  }

  const value =
    "value" in node && typeof node.value === "string" ? node.value : "";
  const children =
    "children" in node && Array.isArray(node.children) ? node.children : [];

  return `${value}${children.map((child) => extractText(child)).join("")}`;
}

function getTableOfContents(markdown: string): TableOfContentsItem[] {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  const slugger = new GithubSlugger();
  const items: TableOfContentsItem[] = [];

  visit(tree, "heading", (node) => {
    if (node.depth !== 2 && node.depth !== 3) {
      return;
    }

    const title = extractText(node).trim();

    if (!title || title.toLowerCase() === "conclusión") {
      return;
    }

    items.push({
      id: slugger.slug(title),
      title,
      depth: node.depth,
    });
  });

  items.push({
    id: "conclusion",
    title: "Conclusión",
    depth: 2,
  });

  return items;
}

function getReadingStats(markdown: string) {
  const plainText = markdown
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/[>#*_`[\]\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const wordCount = plainText.length > 0 ? plainText.split(" ").length : 0;
  const readMinutes = Math.max(1, Math.round(wordCount / 190));

  return {
    wordCount,
    readTime: `${readMinutes} min de lectura`,
  };
}

function sortArticlesByPublishedDate(first: ArticleSummary, second: ArticleSummary) {
  return (
    new Date(second.publishedAt).getTime() - new Date(first.publishedAt).getTime()
  );
}

function getCategoriesFromArticles(articles: ArticleSummary[]) {
  const categorySlugs = new Set(articles.map((article) => article.categorySlug));

  return siteCategories.filter((category) => categorySlugs.has(category.slug));
}

function getContributorsFromArticles(articles: ArticleSummary[]): Author[] {
  const contributors = new Map<string, Author>();

  for (const article of articles) {
    if (!contributors.has(article.authorSlug)) {
      contributors.set(article.authorSlug, article.author);
    }
  }

  return [...contributors.values()];
}

function buildTopicSummaries(articles: ArticleSummary[]): TopicSummary[] {
  const topicMap = new Map<
    string,
    {
      label: string;
      articles: ArticleSummary[];
    }
  >();

  for (const article of articles) {
    for (const tag of article.tags) {
      const current = topicMap.get(tag.slug);

      if (current) {
        current.articles.push(article);
      } else {
        topicMap.set(tag.slug, {
          label: tag.label,
          articles: [article],
        });
      }
    }
  }

  return [...topicMap.entries()]
    .map(([slug, topic]) => {
      const topicArticles = [...topic.articles].sort(sortArticlesByPublishedDate);

      return {
        slug,
        label: topic.label,
        articleCount: topicArticles.length,
        articles: topicArticles,
        categories: getCategoriesFromArticles(topicArticles),
        contributors: getContributorsFromArticles(topicArticles),
        latestArticle: topicArticles[0],
      };
    })
    .sort((first, second) => {
      if (first.articleCount !== second.articleCount) {
        return second.articleCount - first.articleCount;
      }

      return (
        new Date(second.latestArticle?.publishedAt ?? 0).getTime() -
        new Date(first.latestArticle?.publishedAt ?? 0).getTime()
      );
    });
}

function buildSeriesSummaries(articles: ArticleSummary[]): SeriesSummary[] {
  const seriesMap = new Map<
    string,
    {
      name: string;
      description: string;
      articles: ArticleSummary[];
    }
  >();

  for (const article of articles) {
    if (!article.series) {
      continue;
    }

    const current = seriesMap.get(article.series.slug);

    if (current) {
      current.articles.push(article);
    } else {
      seriesMap.set(article.series.slug, {
        name: article.series.name,
        description: article.series.description,
        articles: [article],
      });
    }
  }

  return [...seriesMap.entries()]
    .map(([slug, series]) => {
      const seriesArticles = [...series.articles].sort(sortArticlesByPublishedDate);

      return {
        slug,
        name: series.name,
        description: series.description,
        articleCount: seriesArticles.length,
        articles: seriesArticles,
        categories: getCategoriesFromArticles(seriesArticles),
        contributors: getContributorsFromArticles(seriesArticles),
        latestArticle: seriesArticles[0],
      };
    })
    .sort((first, second) => {
      if (first.articleCount !== second.articleCount) {
        return second.articleCount - first.articleCount;
      }

      return (
        new Date(second.latestArticle?.publishedAt ?? 0).getTime() -
        new Date(first.latestArticle?.publishedAt ?? 0).getTime()
      );
    });
}

function parseArticleFile(fileName: string): Article {
  const slug = fileName.replace(/\.md$/, "");
  const filePath = path.join(articlesDirectory, fileName);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const frontmatter = data as Omit<ArticleFrontmatter, "slug">;
  const author = authors.find((candidate) => candidate.slug === frontmatter.authorSlug);

  if (!author) {
    throw new Error(`Author not found for article "${slug}".`);
  }

  const [beforeInlineAd, afterInlineAd = ""] = content.split(inlineAdMarker);
  const readingStats = getReadingStats(content);
  const tags = Array.isArray(frontmatter.tags)
    ? frontmatter.tags.map((tag) => toTag(tag))
    : [];
  const series = toSeries(frontmatter.series);

  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    excerpt: frontmatter.excerpt,
    category: frontmatter.category,
    categorySlug: frontmatter.categorySlug,
    publishedAt: frontmatter.publishedAt,
    updatedAt: frontmatter.updatedAt,
    coverImage: frontmatter.coverImage,
    imageAlt: frontmatter.imageAlt,
    featured: frontmatter.featured,
    popular: frontmatter.popular,
    authorSlug: frontmatter.authorSlug,
    author,
    readTime: readingStats.readTime,
    wordCount: readingStats.wordCount,
    tags,
    series,
    contentHtml: markdownToHtml(content),
    contentBeforeInlineAdHtml: markdownToHtml(beforeInlineAd),
    contentAfterInlineAdHtml: markdownToHtml(afterInlineAd),
    tableOfContents: getTableOfContents(content),
  };
}

function loadArticles() {
  if (cachedArticles) {
    return cachedArticles;
  }

  const entries = fs
    .readdirSync(articlesDirectory)
    .filter((entry) => entry.endsWith(".md"))
    .map((entry) => parseArticleFile(entry))
    .sort((first, second) =>
      sortArticlesByPublishedDate(toSummary(first), toSummary(second)),
    );

  cachedArticles = entries;
  return cachedArticles;
}

export function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const stableDate = new Date(Date.UTC(year, month - 1, day, 12));

  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(stableDate);
}

export function getAllArticles(): ArticleSummary[] {
  return loadArticles().map(toSummary);
}

export function getFeaturedArticles() {
  return getAllArticles().filter((article) => article.featured);
}

export function getPopularArticles(limit = 4) {
  return getAllArticles()
    .filter((article) => article.popular)
    .slice(0, limit);
}

export function getArticleBySlug(slug: string) {
  return loadArticles().find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, categorySlug: string, limit = 3) {
  const sorted = getAllArticles();
  const sameCategory = sorted.filter(
    (article) => article.slug !== slug && article.categorySlug === categorySlug,
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = sorted.filter(
    (article) =>
      article.slug !== slug &&
      article.categorySlug !== categorySlug &&
      !sameCategory.some((related) => related.slug === article.slug),
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getArticlesRelatedByTags(
  excludedArticleSlugs: string[],
  tagSlugs: string[],
  limit = 3,
  excludedAuthorSlug?: string,
): TaggedArticleMatch[] {
  const excludedSet = new Set(excludedArticleSlugs);
  const tagSet = new Set(tagSlugs);

  return getAllArticles()
    .filter((article) => {
      if (excludedSet.has(article.slug)) {
        return false;
      }

      if (excludedAuthorSlug && article.authorSlug === excludedAuthorSlug) {
        return false;
      }

      return article.tags.some((tag) => tagSet.has(tag.slug));
    })
    .map((article) => ({
      article,
      sharedTags: article.tags.filter((tag) => tagSet.has(tag.slug)),
    }))
    .sort((first, second) => {
      if (first.sharedTags.length !== second.sharedTags.length) {
        return second.sharedTags.length - first.sharedTags.length;
      }

      return sortArticlesByPublishedDate(first.article, second.article);
    })
    .slice(0, limit);
}

export function getArticlesByCategorySlug(categorySlug: string) {
  return getAllArticles().filter((article) => article.categorySlug === categorySlug);
}

export function getArticlesByAuthorSlug(authorSlug: string) {
  return getAllArticles().filter((article) => article.authorSlug === authorSlug);
}

export function filterArticles(query?: string, categorySlug?: string) {
  const normalizedQuery = query?.trim().toLowerCase() ?? "";
  const normalizedCategory = categorySlug?.trim().toLowerCase() ?? "";

  return getAllArticles().filter((article) => {
    const searchableText = [
      article.title,
      article.excerpt,
      article.description,
      article.series?.name ?? "",
      ...article.tags.map((tag) => tag.label),
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      normalizedQuery.length === 0 || searchableText.includes(normalizedQuery);

    const matchesCategory =
      normalizedCategory.length === 0 || article.categorySlug === normalizedCategory;

    return matchesQuery && matchesCategory;
  });
}

export function getCategorySummaries(): CategorySummary[] {
  const allArticles = getAllArticles();

  return siteCategories.map((category) => {
    const articles = allArticles.filter((article) => article.categorySlug === category.slug);
    const popularArticles = articles.filter((article) => article.popular);

    return {
      ...category,
      articleCount: articles.length,
      articles,
      featuredArticles: articles.filter((article) => article.featured),
      popularArticles,
      weeklyPopularArticles: (popularArticles.length > 0 ? popularArticles : articles).slice(0, 3),
      contributors: getContributorsFromArticles(articles),
      topics: buildTopicSummaries(articles),
      seriesList: buildSeriesSummaries(articles),
      latestArticle: articles[0],
    };
  });
}

export function getCategoryBySlug(slug: string) {
  return getCategorySummaries().find((category) => category.slug === slug);
}

export function getTopicSummaries() {
  return buildTopicSummaries(getAllArticles());
}

export function getTopicBySlug(slug: string) {
  return getTopicSummaries().find((topic) => topic.slug === slug);
}

export function getSeriesSummaries() {
  return buildSeriesSummaries(getAllArticles());
}

export function getSeriesBySlug(slug: string) {
  return getSeriesSummaries().find((series) => series.slug === slug);
}

export function getAuthorSummaries(): AuthorSummary[] {
  const allArticles = getAllArticles();

  return authors
    .map((author) => {
      const articles = allArticles.filter((article) => article.authorSlug === author.slug);
      const categorySlugs = new Set(articles.map((article) => article.categorySlug));

      return {
        ...author,
        articleCount: articles.length,
        articles,
        categories: siteCategories.filter((category) => categorySlugs.has(category.slug)),
        tags: buildTopicSummaries(articles),
        seriesList: buildSeriesSummaries(articles),
        latestArticle: articles[0],
      };
    })
    .filter((author) => author.articleCount > 0);
}

export function getAuthorBySlug(slug: string) {
  return getAuthorSummaries().find((author) => author.slug === slug);
}

export function getAuthorRelatedByTags(authorSlug: string, limit = 3) {
  const author = getAuthorBySlug(authorSlug);

  if (!author) {
    return [];
  }

  return getArticlesRelatedByTags(
    author.articles.map((article) => article.slug),
    author.tags.map((tag) => tag.slug),
    limit,
    author.slug,
  );
}
