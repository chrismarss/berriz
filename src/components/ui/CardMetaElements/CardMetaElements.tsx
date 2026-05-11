import { useState } from "react";

// ─── PlayOverlay ──────────────────────────────────────────
export interface PlayOverlayProps {
  state?: "default" | "hover";
  onClick?: () => void;
  "aria-label"?: string;
}

export function PlayOverlay({
  state: stateProp,
  onClick,
  "aria-label": ariaLabel = "재생",
}: PlayOverlayProps) {
  const [hovered, setHovered] = useState(false);
  const isHover = stateProp === "hover" || hovered;

  const color = isHover
    ? "var(--color-icon-secondary)"
    : "var(--color-icon-white)";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 37,
        height: 37,
        padding: 0,
        border: `1px solid ${color}`,
        borderRadius: "50%",
        backgroundColor: "transparent",
        cursor: "pointer",
        overflow: "hidden",
        flexShrink: 0,
        transition: "border-color 0.15s ease",
      }}
    >
      {/* 우향 삼각형 (▶) — 15×18 viewport */}
      <svg
        width="14"
        height="16"
        viewBox="0 0 15 18"
        fill={color}
        aria-hidden="true"
        style={{ marginLeft: 2, transition: "fill 0.15s ease" }}
      >
        <polygon points="0,0 15,9 0,18" />
      </svg>
    </button>
  );
}

// ─── CardTitle ────────────────────────────────────────────
export interface CardTitleProps {
  children: React.ReactNode;
  state?: "default" | "focus";
  onFocus?: () => void;
  onBlur?: () => void;
}

export function CardTitle({
  children,
  state: stateProp,
  onFocus,
  onBlur,
}: CardTitleProps) {
  const [focused, setFocused] = useState(false);
  const isFocus = stateProp === "focus" || focused;

  return (
    <span
      tabIndex={0}
      onFocus={() => {
        setFocused(true);
        onFocus?.();
      }}
      onBlur={() => {
        setFocused(false);
        onBlur?.();
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-family)",
        fontSize: "var(--font-size-12)",
        fontWeight: "var(--font-weight-bold)",
        lineHeight: "var(--spacing-md)",
        color: "var(--color-text-grey)",
        whiteSpace: "nowrap",
        borderBottom: isFocus ? "1px solid var(--color-border-grey)" : "none",
        outline: "none",
        cursor: "default",
        transition: "border-color 0.1s ease",
      }}
    >
      {children}
    </span>
  );
}

// ─── CardImage ────────────────────────────────────────────
export type CardImageSize = "sm" | "md";

export interface CardImageProps {
  src: string;
  alt?: string;
  size?: CardImageSize;
}

const IMAGE_SIZE: Record<CardImageSize, { width: number; height: number }> = {
  sm: { width: 156, height: 156 },
  md: { width: 223, height: 148 },
};

export function CardImage({ src, alt = "", size = "sm" }: CardImageProps) {
  const { width, height } = IMAGE_SIZE[size];

  return (
    <div
      style={{
        width,
        height,
        overflow: "hidden",
        flexShrink: 0,
        position: "relative",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
