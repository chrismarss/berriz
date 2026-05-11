import { useState } from "react";
import { Icon } from "../Icon";

// ─── 타입 ──────────────────────────────────────────────
export interface StepperProps {
  onPrev?: () => void;
  onNext?: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  "aria-label"?: string;
}

// ─── StepperButton (내부) ──────────────────────────────
interface StepperButtonProps {
  direction: "left" | "right";
  disabled?: boolean;
  onClick?: () => void;
  "aria-label": string;
}

function StepperButton({
  direction,
  disabled = false,
  onClick,
  "aria-label": ariaLabel,
}: StepperButtonProps) {
  const [hovered, setHovered] = useState(false);

  const isLeft = direction === "left";
  const borderColor =
    hovered && !disabled
      ? "var(--color-border-grey)"
      : "var(--color-border-default)";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 18,
        height: 16,
        padding: 0,
        backgroundColor: "var(--color-surface-white)",
        border: `1px solid ${borderColor}`,
        borderRadius: isLeft
          ? `var(--radius-sm) 0 0 var(--radius-sm)`
          : `0 var(--radius-sm) var(--radius-sm) 0`,
        marginRight: isLeft ? -1 : 0,
        cursor: disabled ? "not-allowed" : "pointer",
        overflow: "hidden",
        flexShrink: 0,
        opacity: disabled ? 0.4 : 1,
        transition: "border-color 0.1s ease",
      }}
    >
      <Icon
        name={`nav-arrow-${direction}`}
        size="sm"
        color={
          disabled
            ? "var(--color-icon-disabled)"
            : "var(--color-text-primary-black)"
        }
      />
    </button>
  );
}

// ─── Stepper ────────────────────────────────────────────
export function Stepper({
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  "aria-label": ariaLabel = "스텝퍼",
}: StepperProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{ display: "inline-flex", alignItems: "center" }}
    >
      <StepperButton
        direction="left"
        disabled={prevDisabled}
        onClick={onPrev}
        aria-label="이전"
      />
      <StepperButton
        direction="right"
        disabled={nextDisabled}
        onClick={onNext}
        aria-label="다음"
      />
    </div>
  );
}
