import Script from "next/script";

import { adsenseClientId, hasAdSenseClient } from "@/lib/adsense";

export function AdSenseScript() {
  if (!hasAdSenseClient()) {
    return null;
  }

  return (
    <Script
      id="adsense-script"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
      crossOrigin="anonymous"
    />
  );
}
