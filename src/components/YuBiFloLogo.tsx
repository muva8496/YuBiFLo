import React from "react";

export interface YuBiFloLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "dark" | "light" | "colored";
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
  onClick?: () => void;
}

/**
 * YuBiFLo Official Brand Emblem Mark:
 * Uses the official YuBiFLo floral cashflow squircle artwork across the app.
 */
export function YuBiFloMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  const src = size > 96 ? "/yubiflo-icon-512.png" : "/yubiflo-icon-192.png";

  return (
    <img
      src={src}
      width={size}
      height={size}
      alt="YuBiFLo Logo Mark"
      draggable={false}
      className={`shrink-0 object-contain select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/**
 * YuBiFLo Official Full Brand Lockup:
 * - variant="dark" / "colored": Dark navy "YuBi" + gold "FLo" on light backgrounds.
 * - variant="light": Crisp white "YuBi" + gold "FLo" on dark backgrounds.
 */
export function YuBiFloLogo({
  size = "md",
  variant = "dark",
  showTagline = true,
  iconOnly = false,
  className = "",
  onClick
}: YuBiFloLogoProps) {
  const iconPixelSizes = {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 50,
    xl: 64
  };

  const lockupHeightClasses = {
    xs: "h-7",
    sm: "h-9",
    md: "h-11",
    lg: "h-14",
    xl: "h-16"
  };

  const textSizes = {
    xs: "text-sm",
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl"
  };

  const currentPx = iconPixelSizes[size];
  const isLightOnDark = variant === "light";

  if (iconOnly) {
    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center select-none ${onClick ? "cursor-pointer group" : ""} ${className}`}
      >
        <div className="relative transition-transform duration-200 group-hover:scale-105">
          <YuBiFloMark size={currentPx} />
        </div>
      </div>
    );
  }

  // When tagline is enabled (standard lockup), render the exact official Canva logo artwork
  if (showTagline) {
    const logoSrc = isLightOnDark ? "/yubiflo-logo-dark-bg.png" : "/yubiflo-logo.png";

    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center select-none ${onClick ? "cursor-pointer group" : ""} ${className}`}
      >
        <img
          src={logoSrc}
          alt="YuBiFLo — Your Business Is A Flower"
          draggable={false}
          className={`${lockupHeightClasses[size]} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]`}
        />
      </div>
    );
  }

  // Compact icon + wordmark variant without tagline
  const textColor = isLightOnDark ? "text-white" : "text-[#050E21]";

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2 select-none ${onClick ? "cursor-pointer group" : ""} ${className}`}
    >
      <div className="relative transition-transform duration-200 group-hover:scale-105">
        <YuBiFloMark size={currentPx} />
      </div>
      <div className={`font-serif font-black tracking-tight leading-none ${textColor} ${textSizes[size]} flex items-center`}>
        <span>YuBi</span>
        <span className={isLightOnDark ? "text-[#E5C158]" : "text-[#C59B36]"}>FLo</span>
      </div>
    </div>
  );
}

export default YuBiFloLogo;
