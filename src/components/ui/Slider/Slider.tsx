// ─── 타입 ──────────────────────────────────────────────
export type SliderDotState = "focus" | "default" | "paused";

export interface SliderProps {
  /** 전체 슬라이드 수 (마지막 dot은 항상 paused) */
  count: number;
  /** 활성(focus) dot의 0-based 인덱스 */
  activeIndex: number;
  /** 접근성 레이블 */
  "aria-label"?: string;
}

// ─── SliderDot ─────────────────────────────────────────
interface SliderDotProps {
  state: SliderDotState;
}

function SliderDot({ state }: SliderDotProps) {
  if (state === "focus") {
    return (
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <circle cx="5" cy="5" r="5" fill="var(--color-text-primary-black)" />
      </svg>
    );
  }

  if (state === "paused") {
    return (
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <circle
          cx="5"
          cy="5"
          r="4.25"
          stroke="var(--color-border-divider)"
          strokeWidth="1.5"
        />
        {/* pause bars: 2.7px wide, 4px tall, centered */}
        <rect
          x="3.15"
          y="3"
          width="1.35"
          height="4"
          rx="0.5"
          fill="var(--color-border-divider)"
        />
        <rect
          x="5.5"
          y="3"
          width="1.35"
          height="4"
          rx="0.5"
          fill="var(--color-border-divider)"
        />
      </svg>
    );
  }

  // default
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle
        cx="5"
        cy="5"
        r="4.25"
        stroke="var(--color-border-divider)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// ─── Slider ────────────────────────────────────────────
export function Slider({
  count,
  activeIndex,
  "aria-label": ariaLabel = "슬라이드 인디케이터",
}: SliderProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--spacing-xxs)",
      }}
    >
      {Array.from({ length: count }, (_, i) => {
        let state: SliderDotState;
        if (i === count - 1) {
          state = "paused";
        } else if (i === activeIndex) {
          state = "focus";
        } else {
          state = "default";
        }

        return <SliderDot key={i} state={state} />;
      })}
    </div>
  );
}
