"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play } from "lucide-react";

interface LivePhonePreviewProps {
  demoUrl: string | null;
  fallbackImage: string;
  alt: string;
}

export function LivePhonePreview({ demoUrl, fallbackImage, alt }: LivePhonePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(280);
  const [showLiveIframe, setShowLiveIframe] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setWidth(el.clientWidth);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const scaleFactor = width / 375;

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden rounded-[2.5rem] bg-[#FBF9F6]">
      {showLiveIframe && demoUrl ? (
        <div
          className="absolute inset-0 overflow-hidden bg-white"
          style={{ width: "100%", height: "100%" }}
        >
          <iframe
            src={`${demoUrl}?preview=1`}
            style={{
              width: "375px",
              height: "812px",
              transform: `scale(${scaleFactor})`,
              transformOrigin: "top left",
              border: "none",
            }}
            loading="lazy"
            title={alt}
          />
        </div>
      ) : (
        <div
          role={demoUrl ? "button" : undefined}
          tabIndex={demoUrl ? 0 : undefined}
          onClick={() => demoUrl && setShowLiveIframe(true)}
          onKeyDown={(e) => {
            if (demoUrl && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setShowLiveIframe(true);
            }
          }}
          className={`relative w-full h-full ${demoUrl ? "cursor-pointer group" : ""}`}
        >
          <img
            src={fallbackImage}
            alt={alt}
            decoding="async"
            className="w-full h-full object-cover block"
          />
          {demoUrl && (
            <div className="absolute inset-x-0 bottom-7 flex justify-center pointer-events-none">
              <span className="inline-flex items-center gap-1.5 bg-[#5C1E2B]/90 group-hover:bg-[#5C1E2B] text-white text-[9px] font-bold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full shadow-lg transition-transform group-hover:scale-105">
                <Play className="w-2.5 h-2.5 fill-white" />
                <span>Live Preview</span>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default LivePhonePreview;
