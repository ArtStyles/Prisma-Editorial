"use client";

import { useEffect, useRef } from "react";

import { type AdPlacement, adsenseClientId, getAdSlot } from "@/lib/adsense";

type AdPlaceholderProps = {
  size: "horizontal" | "rectangle" | "vertical";
  placement: AdPlacement;
  label?: string;
  className?: string;
};

const sizes = {
  horizontal: {
    name: "728 x 90",
    containerClassName: "mx-auto w-full max-w-[728px] min-h-[90px]",
    adStyle: { minHeight: "90px" },
  },
  rectangle: {
    name: "300 x 250",
    containerClassName: "mx-auto w-full max-w-[300px] min-h-[250px]",
    adStyle: { minHeight: "250px" },
  },
  vertical: {
    name: "300 x 600",
    containerClassName: "mx-auto w-full max-w-[300px] min-h-[600px]",
    adStyle: { minHeight: "600px" },
  },
};

export function AdPlaceholder({
  size,
  placement,
  label = "Espacio para anuncio",
  className = "",
}: AdPlaceholderProps) {
  const adSize = sizes[size];
  const slot = getAdSlot(placement);
  const adRef = useRef<HTMLModElement | null>(null);
  const showRealAd = adsenseClientId.length > 0 && slot.length > 0;

  useEffect(() => {
    if (!showRealAd || !adRef.current) {
      return;
    }

    const adElement = adRef.current;

    if (adElement.dataset.adRequestStatus === "loaded") {
      return;
    }

    try {
      ((window as Window & { adsbygoogle?: unknown[] }).adsbygoogle =
        (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle || []).push({});
      adElement.dataset.adRequestStatus = "loaded";
    } catch {
      adElement.dataset.adRequestStatus = "pending";
    }
  }, [showRealAd, slot]);

  return (
    <div className={`${adSize.containerClassName} ${className}`}>
      {showRealAd ? (
        <div className="overflow-hidden rounded-[24px] border border-white/70 bg-white/88 px-2 py-2 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          {/* This ins element is where the live Google AdSense slot will render once the site is approved. */}
          <ins
            ref={adRef}
            className="adsbygoogle block w-full overflow-hidden rounded-[20px]"
            style={adSize.adStyle}
            data-ad-client={adsenseClientId}
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div className="flex h-full min-h-inherit items-center justify-center rounded-[24px] border border-dashed border-sky-200 bg-sky-50/70 px-6 py-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-sky-600">
              {adSize.name}
            </p>
            <p className="font-display text-xl text-slate-900">{label}</p>
            <p className="mx-auto max-w-[18rem] text-sm leading-6 text-slate-600">
              Configura tu cliente y tus slots de AdSense para activar este bloque.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
