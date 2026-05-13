export const adsenseClientId =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? "";

const slotMap = {
  homeHero: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_HERO?.trim() ?? "",
  homeInline: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_INLINE?.trim() ?? "",
  articleTop: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_TOP?.trim() ?? "",
  articleInline: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_INLINE?.trim() ?? "",
  articleBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_BOTTOM?.trim() ?? "",
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR?.trim() ?? "",
  sectionTop: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SECTION_TOP?.trim() ?? "",
  authorTop: process.env.NEXT_PUBLIC_ADSENSE_SLOT_AUTHOR_TOP?.trim() ?? "",
} as const;

export type AdPlacement = keyof typeof slotMap;

export function getAdSlot(placement: AdPlacement) {
  return slotMap[placement];
}

export function hasAdSenseClient() {
  return adsenseClientId.length > 0;
}

export function getAdSensePublisherId() {
  if (!adsenseClientId.startsWith("ca-pub-")) {
    return "";
  }

  return adsenseClientId.replace(/^ca-/, "");
}

export function getAdsTxtLine() {
  const publisherId = getAdSensePublisherId();

  if (!publisherId) {
    return "";
  }

  return `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0`;
}
