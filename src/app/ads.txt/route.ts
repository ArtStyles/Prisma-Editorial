import { NextResponse } from "next/server";

import { getAdsTxtLine } from "@/lib/adsense";

export function GET() {
  const sellerLine = getAdsTxtLine();
  const body =
    sellerLine ||
    [
      "# Add NEXT_PUBLIC_ADSENSE_CLIENT_ID in your environment to publish your AdSense seller record.",
      "# Example:",
      "# NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-1234567890123456",
    ].join("\n");

  return new NextResponse(`${body}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
