"use client";

import React from "react";

interface RealisticIPhoneProps {
  imageSrc?: string;
  imageAlt?: string;
  onImageError?: () => void;
  children?: React.ReactNode;
  variant?: "black-titanium" | "champagne-titanium";
  size?: "compact" | "medium" | "hero";
  shadowStyle?: "studio-left" | "centered";
  className?: string;
  showHomeIndicator?: boolean;
  dynamicIslandSize?: "sm" | "md" | "lg";
}

/**
 * Photorealistic Apple iPhone frame with brushed titanium edges,
 * authentic side buttons, Dynamic Island optics, glass sheen, and studio shadows.
 */
export function RealisticIPhone({
  imageSrc,
  imageAlt = "Wedding Invitation Mobile Preview",
  onImageError,
  children,
  variant = "black-titanium",
  size = "medium",
  shadowStyle = "centered",
  className = "",
  showHomeIndicator = true,
  dynamicIslandSize = "md",
}: RealisticIPhoneProps) {
  const frameGradient =
    variant === "champagne-titanium"
      ? "linear-gradient(155deg, #cbb79b 0%, #8f7b62 24%, #5e4e3d 52%, #9a856b 78%, #3c3126 100%)"
      : "linear-gradient(150deg, #4f4b48 0%, #1c1a19 22%, #0e0d0d 52%, #3a3633 80%, #151312 100%)";

  const buttonColor =
    variant === "champagne-titanium" ? "bg-[#7a664f]" : "bg-[#2b2826]";

  const outerRadius =
    size === "compact"
      ? "rounded-[1.35rem] p-[2px]"
      : size === "medium"
      ? "rounded-[1.85rem] p-[2.5px]"
      : "rounded-[3.1rem] p-[3px]";

  const bezelRadius =
    size === "compact"
      ? "rounded-[1.24rem] p-[3.5px]"
      : size === "medium"
      ? "rounded-[1.72rem] p-[5px]"
      : "rounded-[2.92rem] p-[7px]";

  const screenRadius =
    size === "compact"
      ? "rounded-[1.05rem]"
      : size === "medium"
      ? "rounded-[1.42rem]"
      : "rounded-[2.5rem]";

  const islandClasses =
    dynamicIslandSize === "sm"
      ? "top-[5px] w-[30%] max-w-[44px] h-[9px]"
      : dynamicIslandSize === "lg"
      ? "top-[10px] w-[88px] h-[24px]"
      : "top-[7px] w-[32%] max-w-[54px] h-[12px]";

  return (
    <div className={`relative select-none ${className}`}>
      {/* Studio Cast Shadow */}
      {shadowStyle === "studio-left" ? (
        <>
          <div className="pointer-events-none absolute -bottom-2.5 -left-2.5 right-2 top-3 rounded-[1.8rem] bg-[#362E26]/22 blur-[10px]" />
          <div className="pointer-events-none absolute -bottom-1 -left-1 right-1 top-1.5 rounded-[1.8rem] bg-black/18 blur-[4px]" />
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute -inset-x-5 -bottom-7 h-14 bg-[#261116]/35 blur-2xl rounded-full" />
          <div className="pointer-events-none absolute -inset-x-2 -bottom-3 h-8 bg-black/25 blur-lg rounded-full" />
        </>
      )}

      {/* Metallic Titanium Chassis */}
      <div
        className={`relative w-full h-full ${outerRadius} shadow-[0_18px_36px_-10px_rgba(18,14,12,0.45)]`}
        style={{ background: frameGradient }}
      >
        {/* Brushed Metallic Rim Highlight */}
        <div
          className={`pointer-events-none absolute inset-0 ${outerRadius.split(" ")[0]} [box-shadow:inset_0_0_0_0.75px_rgba(255,255,255,0.28),inset_0_1px_1.5px_rgba(255,255,255,0.35)]`}
        />

        {/* Side Hardware Buttons */}
        {size === "hero" ? (
          <>
            <div className={`absolute -left-[3px] top-[15%] w-[3px] h-[6%] rounded-l-sm ${buttonColor} shadow-sm`} />
            <div className={`absolute -left-[3px] top-[23%] w-[3px] h-[9%] rounded-l-sm ${buttonColor} shadow-sm`} />
            <div className={`absolute -left-[3px] top-[34%] w-[3px] h-[9%] rounded-l-sm ${buttonColor} shadow-sm`} />
            <div className={`absolute -right-[3px] top-[26%] w-[3px] h-[13%] rounded-r-sm ${buttonColor} shadow-sm`} />
          </>
        ) : (
          <>
            <div className={`absolute -left-[2px] top-[18%] w-[2px] h-[6%] rounded-l-sm ${buttonColor}`} />
            <div className={`absolute -left-[2px] top-[26%] w-[2px] h-[9%] rounded-l-sm ${buttonColor}`} />
            <div className={`absolute -left-[2px] top-[37%] w-[2px] h-[9%] rounded-l-sm ${buttonColor}`} />
            <div className={`absolute -right-[2px] top-[28%] w-[2px] h-[13%] rounded-r-sm ${buttonColor}`} />
          </>
        )}

        {/* Inner OLED Black Bezel */}
        <div className={`relative w-full h-full bg-[#09090B] ${bezelRadius}`}>
          {/* Active Glass Screen */}
          <div className={`relative w-full h-full bg-[#FBF8F3] ${screenRadius} overflow-hidden`}>
            {/* Dynamic Island */}
            <div
              className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${islandClasses} bg-[#060607] rounded-full z-30 flex items-center justify-end pr-[7%] shadow-[0_1px_2px_rgba(0,0,0,0.4)]`}
            >
              <span
                className={`${
                  size === "hero" ? "w-[7px] h-[7px]" : "w-[4px] h-[4px]"
                } rounded-full bg-[#151824] ring-[0.75px] ring-[#2a2f42]/80 relative`}
              >
                <span className="absolute top-[1px] left-[1px] w-[1.5px] h-[1.5px] rounded-full bg-[#5b77b8]/70" />
              </span>
            </div>

            {/* Screen Image or Interactive Content */}
            {children ? (
              children
            ) : (
              imageSrc && (
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  onError={onImageError}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block"
                />
              )
            )}

            {/* Home Indicator */}
            {showHomeIndicator && (
              <div
                className={`pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-black/25 z-30 ${
                  size === "hero"
                    ? "bottom-[7px] w-[104px] h-[4px]"
                    : "bottom-[4px] w-[36%] h-[2.5px]"
                }`}
              />
            )}

            {/* Subtle Glass Screen Sheen */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/[0.03] via-transparent to-white/[0.14] z-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default RealisticIPhone;
