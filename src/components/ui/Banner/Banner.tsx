import type { CSSProperties } from "react";

export type BannerOrientation = "vertical" | "horizontal";

export interface BannerProps {
  /** 배너 방향. vertical=이미지+텍스트 오버레이, horizontal=이미지만 */
  orientation?: BannerOrientation;
  /** 배경/배너 이미지 URL */
  imageSrc: string;
  /** 이미지 alt */
  imageAlt?: string;
  /** 이벤트 라벨 (vertical 전용, 예: "Melon Event") */
  label?: string;
  /** 메인 타이틀 (vertical 전용) */
  title?: string;
  /** 설명 텍스트 (vertical 전용) */
  description?: string;
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 추가 스타일 */
  style?: CSSProperties;
  /** 접근성 레이블 */
  "aria-label"?: string;
}

export function Banner({
  orientation = "vertical",
  imageSrc,
  imageAlt = "",
  label,
  title,
  description,
  onClick,
  style: externalStyle,
  "aria-label": ariaLabel,
}: BannerProps) {
  const isVertical = orientation === "vertical";
  const isClickable = !!onClick;
  const hasOverlay = isVertical && (label || title || description);

  const containerStyle: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    width: isVertical ? 236 : 280,
    height: isVertical ? 315 : 188,
    borderRadius: "var(--radius-sm)",
    flexShrink: 0,
    cursor: isClickable ? "pointer" : "default",
    ...externalStyle,
  };

  const imageStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const overlayStyle: CSSProperties = {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: 90,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "var(--spacing-xxs)",
    paddingLeft: "var(--spacing-md)",
    paddingTop: "var(--spacing-xs)",
    paddingBottom: "var(--spacing-xs)",
    backgroundColor: "var(--color-green-800)",
    backdropFilter: "blur(2px)",
    WebkitBackdropFilter: "blur(2px)",
  };

  const labelStyle: CSSProperties = {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-bold)",
    color: "var(--color-yellow-400)",
    lineHeight: "var(--line-height-16)",
  };

  const titleStyle: CSSProperties = {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-17)",
    fontWeight: "var(--font-weight-bold)",
    color: "var(--color-text-primary-white)",
    lineHeight: "28px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width: "100%",
    paddingRight: "var(--spacing-md)",
  };

  const descriptionStyle: CSSProperties = {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-13)",
    fontWeight: "var(--font-weight-regular)",
    color: "var(--color-white-60)",
    lineHeight: "var(--line-height-16)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width: "100%",
    paddingRight: "var(--spacing-md)",
  };

  return (
    <div
      style={containerStyle}
      onClick={isClickable ? onClick : undefined}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-label={ariaLabel ?? title}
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
      <img src={imageSrc} alt={imageAlt} style={imageStyle} />
      {hasOverlay && (
        <div style={overlayStyle}>
          {label && <span style={labelStyle}>{label}</span>}
          {title && <span style={titleStyle}>{title}</span>}
          {description && <span style={descriptionStyle}>{description}</span>}
        </div>
      )}
    </div>
  );
}
