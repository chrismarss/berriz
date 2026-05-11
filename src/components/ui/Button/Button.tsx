import { useState, type ButtonHTMLAttributes, type CSSProperties } from "react";

// ─── 타입 ──────────────────────────────────────────────
export type ButtonVariant = "filled" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// ─── 사이즈 설정 ────────────────────────────────────────
const SIZE_CONFIG: Record<ButtonSize, CSSProperties> = {
  lg: {
    height: 52,
    paddingLeft: "var(--spacing-xl)",
    paddingRight: "var(--spacing-xl)",
    fontSize: "var(--font-size-15)",
    fontWeight: "var(--font-weight-semibold)",
    lineHeight: "var(--spacing-lg)",
  },
  md: {
    height: 40,
    paddingLeft: "var(--spacing-md)",
    paddingRight: "var(--spacing-md)",
    fontSize: "var(--font-size-15)",
    fontWeight: "var(--font-weight-semibold)",
    lineHeight: "var(--spacing-lg)",
  },
  sm: {
    height: 24,
    paddingLeft: "var(--spacing-xs)",
    paddingRight: "var(--spacing-xs)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-regular)",
    lineHeight: "var(--line-height-18)",
  },
};

// ─── 상태별 스타일 계산 ─────────────────────────────────
function getFilledInteractionStyle(
  hovered: boolean,
  pressed: boolean,
  focused: boolean,
): CSSProperties {
  if (pressed) return { backgroundColor: "var(--color-primary-800)" };
  if (focused) {
    return {
      backgroundColor: "var(--color-surface-pressed)",
      outline: "3px solid var(--color-border-default)",
      outlineOffset: "0px",
    };
  }
  if (hovered) return { backgroundColor: "var(--color-surface-active)" };
  return { backgroundColor: "var(--color-surface-accent)" };
}

function getOutlineInteractionStyle(
  hovered: boolean,
  pressed: boolean,
  focused: boolean,
): CSSProperties {
  if (focused) {
    return {
      backgroundColor: "var(--color-surface-white)",
      border: "1.5px solid var(--color-border-focused)",
      boxShadow: "var(--shadow-medium)",
    };
  }
  if (pressed) {
    return {
      backgroundColor: "var(--color-surface-grey)",
      border: "1.5px solid var(--color-border-default)",
    };
  }
  if (hovered) {
    return {
      backgroundColor: "var(--color-grey-100)",
      border: "1.5px solid var(--color-border-default)",
    };
  }
  return {
    backgroundColor: "var(--color-surface-light-grey)",
    border: "1.5px solid var(--color-border-default)",
  };
}

// ─── Button ────────────────────────────────────────────
export function Button({
  variant = "filled",
  size = "lg",
  disabled = false,
  children,
  style: externalStyle,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  onFocus,
  onBlur,
  ...rest
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [focused, setFocused] = useState(false);

  const textColor = disabled
    ? "var(--color-text-disabled)"
    : variant === "filled"
      ? "var(--color-text-primary-white)"
      : "var(--color-text-secondary-dark-grey)";

  const interactionStyle: CSSProperties = disabled
    ? variant === "filled"
      ? { backgroundColor: "var(--color-surface-grey)" }
      : { border: "1.5px solid var(--color-border-default)" }
    : variant === "filled"
      ? getFilledInteractionStyle(hovered, pressed, focused)
      : getOutlineInteractionStyle(hovered, pressed, focused);

  const computedStyle: CSSProperties = {
    // 레이아웃
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    // 사이즈
    ...SIZE_CONFIG[size],
    // 타이포그래피
    fontFamily: "var(--font-family)",
    color: textColor,
    textAlign: "center",
    whiteSpace: "nowrap",
    // 기본 리셋
    border: "none",
    outline: "none",
    overflow: "hidden",
    cursor: disabled ? "not-allowed" : "pointer",
    transition:
      "background-color 0.1s ease, border-color 0.1s ease, box-shadow 0.1s ease",
    // 상태 스타일 (override)
    ...interactionStyle,
    // 외부 스타일 (최종 override)
    ...externalStyle,
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={computedStyle}
      onMouseEnter={(e) => {
        if (!disabled) setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        setPressed(false);
        onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        if (!disabled) setPressed(true);
        onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        setPressed(false);
        onMouseUp?.(e);
      }}
      onFocus={(e) => {
        if (!disabled) setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      {...rest}
    >
      <span
        style={{
          paddingLeft: "var(--spacing-xs)",
          paddingRight: "var(--spacing-xs)",
        }}
      >
        {children}
      </span>
    </button>
  );
}
