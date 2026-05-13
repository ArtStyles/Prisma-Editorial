export type Author = {
  slug: string;
  name: string;
  role: string;
  schemaType: "Organization" | "Person";
  bio: string;
  focus: string;
  initials: string;
  portraitImage: string;
  portraitAlt: string;
  voice: string;
  activeSince: string;
  base: string;
  disclosure?: string;
};

export type TableOfContentsItem = {
  id: string;
  title: string;
  depth: 2 | 3;
};

export type ArticleTag = {
  slug: string;
  label: string;
};

export type ArticleSeriesFrontmatter = {
  name: string;
  description: string;
};

export type ArticleSeries = ArticleSeriesFrontmatter & {
  slug: string;
};

export type ArticleFrontmatter = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  publishedAt: string;
  updatedAt: string;
  coverImage: string;
  imageAlt: string;
  featured: boolean;
  popular: boolean;
  authorSlug: string;
  tags: string[];
  series?: ArticleSeriesFrontmatter;
};

export type ArticleSummary = Omit<ArticleFrontmatter, "tags" | "series"> & {
  author: Author;
  readTime: string;
  wordCount: number;
  tags: ArticleTag[];
  series?: ArticleSeries;
};

export type Article = ArticleSummary & {
  contentHtml: string;
  contentBeforeInlineAdHtml: string;
  contentAfterInlineAdHtml: string;
  tableOfContents: TableOfContentsItem[];
};

export type SiteCategory = {
  slug: string;
  name: string;
  description: string;
  spotlight: string;
  gradient: string;
  comingSoon?: boolean;
};

export type TopicSummary = {
  slug: string;
  label: string;
  articleCount: number;
  articles: ArticleSummary[];
  categories: SiteCategory[];
  contributors: Author[];
  latestArticle?: ArticleSummary;
};

export type SeriesSummary = ArticleSeries & {
  articleCount: number;
  articles: ArticleSummary[];
  categories: SiteCategory[];
  contributors: Author[];
  latestArticle?: ArticleSummary;
};

export type TaggedArticleMatch = {
  article: ArticleSummary;
  sharedTags: ArticleTag[];
};

export type CategorySummary = SiteCategory & {
  articleCount: number;
  articles: ArticleSummary[];
  featuredArticles: ArticleSummary[];
  popularArticles: ArticleSummary[];
  weeklyPopularArticles: ArticleSummary[];
  contributors: Author[];
  topics: TopicSummary[];
  seriesList: SeriesSummary[];
  latestArticle?: ArticleSummary;
};

export type AuthorSummary = Author & {
  articleCount: number;
  articles: ArticleSummary[];
  categories: SiteCategory[];
  tags: TopicSummary[];
  seriesList: SeriesSummary[];
  latestArticle?: ArticleSummary;
};
