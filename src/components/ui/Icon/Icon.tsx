import type { SVGProps } from "react";

// ─── 타입 ──────────────────────────────────────────────
export type IconName =
  | "arrow-left"
  | "arrow-right"
  | "arrow-up"
  | "nav-arrow-left"
  | "nav-arrow-right"
  | "search"
  | "shuffle"
  | "star"
  | "ticket"
  | "up";

export type IconSize = "sm" | "lg";

const SIZE_PX: Record<IconSize, number> = { sm: 16, lg: 24 };

// ─── SVG 경로 정의 ─────────────────────────────────────
// viewBox: 0 0 24 24 기준
// 대부분 stroke="currentColor" (CSS color 상속)
// 'up'만 fill="currentColor" (filled triangle)
const ICONS: Record<IconName, React.ReactNode> = {
  "arrow-left": (
    <path
      d="M20 12H4M11 5l-7 7 7 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),

  "arrow-right": (
    <path
      d="M4 12h16M13 5l7 7-7 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),

  "arrow-up": (
    <path
      d="M12 20V4M5 11l7-7 7 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),

  "nav-arrow-left": (
    <path
      d="M15 6l-6 6 6 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),

  "nav-arrow-right": (
    <path
      d="M9 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),

  search: (
    <>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),

  shuffle: (
    <>
      {/* Lower-left to upper-right */}
      <path
        d="M2 17h2.5C8 17 9.5 10 14 10H18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Upper-left to lower-right */}
      <path
        d="M2 7h2.5C8 7 9.5 14 14 14H18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Arrowheads right-top */}
      <path
        d="M16 5l4 2-4 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrowheads right-bottom */}
      <path
        d="M16 15l4 2-4 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),

  star: (
    <path
      d="M12 2l2.753 8.472H22.5l-7.127 5.18 2.723 8.348L12 19.346l-6.096 4.654 2.723-8.348L1.5 10.472H9.247L12 2z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),

  ticket: (
    <>
      {/* 티켓 외곽: 왼쪽 stub + 오른쪽 몸통, 양쪽에 반원 notch */}
      <path
        d="M3 8.5V7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v1.5
           a2 2 0 0 1 0 4V16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3.5
           a2 2 0 0 1 0-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* 천공 구분선 */}
      <path
        d="M9 6v12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 2"
      />
    </>
  ),

  // ▲ 채워진 삼각형 (filled, stroke 없음)
  up: <path d="M12 5L21.5 19.5H2.5L12 5Z" fill="currentColor" />,
};

// ─── Icon 컴포넌트 ─────────────────────────────────────
export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  "color" | "name"
> {
  /** 아이콘 이름 */
  name: IconName;
  /** sm=16px / lg=24px (기본값: lg) */
  size?: IconSize;
  /** CSS color 값 또는 var(--color-*). 미지정 시 currentColor 상속 */
  color?: string;
}

export function Icon({
  name,
  size = "lg",
  color,
  style,
  "aria-label": ariaLabel,
  ...rest
}: IconProps) {
  const px = SIZE_PX[size];

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : undefined}
      style={{ color, flexShrink: 0, display: "inline-block", ...style }}
      {...rest}
    >
      {ICONS[name]}
    </svg>
  );
}
