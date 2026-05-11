import { useState, type CSSProperties } from "react";
import {
  CardImage,
  CardTitle,
  PlayOverlay,
} from "../CardMetaElements/CardMetaElements";

// ─── 타입 ──────────────────────────────────────────────────

export type CardLayout = "vertical" | "horizontal";

export interface CardProps {
  /** 카드 레이아웃. vertical=이미지 상단, horizontal=이미지 좌측 */
  layout?: CardLayout;
  /** 카드 제목 */
  title: string;
  /** 보조 텍스트 (아티스트명, 부제 등) */
  subtitle?: string;
  /** 배지 라벨 (우측 상단 작은 텍스트, 예: "NEW", 장르명) */
  badge?: string;
  /** 썸네일 이미지 URL */
  imageSrc: string;
  /** 썸네일 이미지 alt */
  imageAlt?: string;
  /** 재생 버튼 표시 여부 */
  showPlayButton?: boolean;
  /** 재생 버튼 클릭 핸들러 */
  onPlay?: () => void;
  /** 카드 전체 클릭 핸들러 */
  onClick?: () => void;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 추가 스타일 */
  style?: CSSProperties;
  /** 접근성 레이블 */
  "aria-label"?: string;
}

// ─── Card ──────────────────────────────────────────────────

export function Card({
  layout = "vertical",
  title,
  subtitle,
  badge,
  imageSrc,
  imageAlt = "",
  showPlayButton = false,
  onPlay,
  onClick,
  disabled = false,
  style: externalStyle,
  "aria-label": ariaLabel,
}: CardProps) {
  const [hovered, setHovered] = useState(false);

  const isClickable = !!onClick && !disabled;
  const imageSize = layout === "vertical" ? "sm" : "md";

  const cardStyle: CSSProperties = {
    display: "inline-flex",
    flexDirection: layout === "vertical" ? "column" : "row",
    alignItems: layout === "vertical" ? "flex-start" : "center",
    gap: layout === "vertical" ? "var(--spacing-sm)" : 0,
    backgroundColor: "var(--color-surface-white)",
    borderRadius: "var(--radius-sm)",
    overflow: "hidden",
    cursor: disabled ? "not-allowed" : isClickable ? "pointer" : "default",
    opacity: disabled ? 0.5 : 1,
    boxShadow: hovered && isClickable ? "var(--shadow-small)" : "none",
    transition: "box-shadow 0.15s ease, opacity 0.15s ease",
    ...externalStyle,
  };

  // ── 이미지 영역 (플레이 버튼 오버레이 포함) ──
  const imageWrapStyle: CSSProperties = {
    position: "relative",
    flexShrink: 0,
  };

  const overlayStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "var(--color-black-50)",
    opacity: hovered && showPlayButton ? 1 : 0,
    transition: "opacity 0.15s ease",
    pointerEvents: hovered && showPlayButton ? "auto" : "none",
  };

  // ── 텍스트 영역 ──
  const textAreaStyle: CSSProperties =
    layout === "vertical"
      ? {
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-xxs)",
          paddingLeft: "var(--spacing-xs)",
          paddingRight: "var(--spacing-xs)",
          paddingBottom: "var(--spacing-sm)",
          width: "100%",
        }
      : {
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-xxs)",
          padding: "var(--spacing-sm)",
          flex: 1,
          minWidth: 0,
        };

  const subtitleStyle: CSSProperties = {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-regular)",
    color: "var(--color-text-grey)",
    lineHeight: "var(--line-height-16)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };

  const badgeStyle: CSSProperties = {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-10)",
    fontWeight: "var(--font-weight-semibold)",
    color: "var(--color-text-accent)",
    lineHeight: "var(--line-height-14)",
  };

  return (
    <article
      style={cardStyle}
      onClick={isClickable ? onClick : undefined}
      onMouseEnter={() => {
        if (!disabled) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      aria-label={ariaLabel ?? title}
      aria-disabled={disabled}
      role={isClickable ? "button" : "article"}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
    >
      {/* 이미지 + 오버레이 */}
      <div style={imageWrapStyle}>
        <CardImage src={imageSrc} alt={imageAlt} size={imageSize} />
        {showPlayButton && (
          <div style={overlayStyle} aria-hidden={!hovered}>
            <PlayOverlay
              state={hovered ? "hover" : "default"}
              onClick={onPlay}
              aria-label={`${title} 재생`}
            />
          </div>
        )}
      </div>

      {/* 텍스트 영역 */}
      <div style={textAreaStyle}>
        {badge && <span style={badgeStyle}>{badge}</span>}
        <CardTitle>{title}</CardTitle>
        {subtitle && <span style={subtitleStyle}>{subtitle}</span>}
      </div>
    </article>
  );
}
