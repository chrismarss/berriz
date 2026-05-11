import { useRef, useState } from "react";
import { Icon } from "../Icon";

// ─── 타입 ──────────────────────────────────────────────

export type SearchBarSize = "lg" | "md" | "sm";
export type SearchBarVariant = "outline" | "filled";

export interface SearchBarProps {
  /** 입력 크기: lg=48px / md=44px / sm=40px (기본값: md) */
  size?: SearchBarSize;
  /** 스타일 variant: outline(테두리) / filled(채워진 배경) (기본값: outline) */
  variant?: SearchBarVariant;
  /** placeholder 텍스트 */
  placeholder?: string;
  /** controlled value */
  value?: string;
  /** value 변경 핸들러 */
  onChange?: (value: string) => void;
  /** 검색 실행 핸들러 (Enter 키 또는 검색 아이콘 클릭 시) */
  onSearch?: (value: string) => void;
  /** 입력값 초기화 핸들러 */
  onClear?: () => void;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 읽기 전용 여부 */
  readOnly?: boolean;
  /** 접근성 레이블 */
  "aria-label"?: string;
  /** 추가 클래스 (제한적 사용) */
  className?: string;
}

// ─── 사이즈 설정 ────────────────────────────────────────

const SIZE_CONFIG: Record<
  SearchBarSize,
  {
    height: string;
    fontSize: string;
    lineHeight: string;
    paddingH: string;
    paddingV: string;
    gap: string;
  }
> = {
  lg: {
    height: "48px",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--line-height-18)",
    paddingH: "var(--spacing-md)",
    paddingV: "var(--spacing-sm)",
    gap: "var(--spacing-xs)",
  },
  md: {
    height: "44px",
    fontSize: "var(--font-size-13)",
    lineHeight: "var(--line-height-16)",
    paddingH: "var(--spacing-sm)",
    paddingV: "var(--spacing-sm)",
    gap: "var(--spacing-xs)",
  },
  sm: {
    height: "40px",
    fontSize: "var(--font-size-13)",
    lineHeight: "var(--line-height-16)",
    paddingH: "var(--spacing-sm)",
    paddingV: "var(--spacing-xs)",
    gap: "var(--spacing-xs)",
  },
};

// ─── SearchBar 컴포넌트 ─────────────────────────────────

export function SearchBar({
  size = "md",
  variant = "outline",
  placeholder = "검색어를 입력하세요",
  value,
  onChange,
  onSearch,
  onClear,
  disabled = false,
  readOnly = false,
  "aria-label": ariaLabel = "검색",
  className,
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasValue = currentValue.length > 0;

  const cfg = SIZE_CONFIG[size];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (!isControlled) setInternalValue(newValue);
    onChange?.(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearch?.(currentValue);
    }
    if (e.key === "Escape") {
      handleClear();
    }
  };

  const handleClear = () => {
    if (!isControlled) setInternalValue("");
    onChange?.("");
    onClear?.();
    inputRef.current?.focus();
  };

  const handleSearchClick = () => {
    if (!disabled) {
      onSearch?.(currentValue);
    }
  };

  // ─── 스타일 계산 ─────────────────────────────────────

  const getBorderColor = () => {
    if (disabled) return "var(--color-border-disabled)";
    if (isFocused) return "var(--color-border-focused)";
    if (hasValue) return "var(--color-border-accent)";
    return "var(--color-border-default)";
  };

  const getBackgroundColor = () => {
    if (disabled) return "var(--color-surface-light-grey)";
    if (variant === "filled") return "var(--color-surface-grey)";
    return "var(--color-surface-white)";
  };

  const getIconColor = () => {
    if (disabled) return "var(--color-icon-disabled)";
    if (hasValue || isFocused) return "var(--color-icon-accent)";
    return "var(--color-icon-grey)";
  };

  const containerStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    width: "100%",
    height: cfg.height,
    paddingLeft: cfg.paddingH,
    paddingRight: cfg.paddingH,
    gap: cfg.gap,
    backgroundColor: getBackgroundColor(),
    border: variant === "outline" ? `1px solid ${getBorderColor()}` : "none",
    borderRadius: "var(--radius-full)",
    boxSizing: "border-box",
    cursor: disabled ? "not-allowed" : "text",
    transition: "border-color 0.15s ease, background-color 0.15s ease",
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    minWidth: 0,
    background: "transparent",
    border: "none",
    outline: "none",
    fontFamily: "var(--font-family)",
    fontSize: cfg.fontSize,
    lineHeight: cfg.lineHeight,
    fontWeight:
      "var(--font-weight-regular)" as React.CSSProperties["fontWeight"],
    color: disabled
      ? "var(--color-text-disabled)"
      : "var(--color-text-primary-black)",
    cursor: disabled ? "not-allowed" : "text",
    padding: 0,
  };

  const clearButtonStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: "none",
    padding: 0,
    cursor: "pointer",
    flexShrink: 0,
    color: "var(--color-icon-grey)",
    lineHeight: 0,
  };

  const searchButtonStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: "none",
    padding: 0,
    cursor: disabled ? "not-allowed" : "pointer",
    flexShrink: 0,
    color: getIconColor(),
    lineHeight: 0,
  };

  return (
    <div
      style={containerStyle}
      className={className}
      onClick={() => {
        if (!disabled) inputRef.current?.focus();
      }}
    >
      {/* 검색 아이콘 (왼쪽) */}
      <button
        type="button"
        aria-label="검색 실행"
        onClick={handleSearchClick}
        disabled={disabled}
        style={searchButtonStyle}
        tabIndex={-1}
      >
        <Icon name="search" size="sm" />
      </button>

      {/* 텍스트 입력 */}
      <input
        ref={inputRef}
        type="search"
        role="searchbox"
        aria-label={ariaLabel}
        value={currentValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        style={inputStyle}
        autoComplete="off"
      />

      {/* 초기화 버튼 (값이 있을 때만) */}
      {hasValue && !disabled && !readOnly && (
        <button
          type="button"
          aria-label="입력값 초기화"
          onClick={handleClear}
          style={clearButtonStyle}
        >
          {/* X 아이콘 (inline SVG — Icon 컴포넌트에 'x-circle' 없으므로 직접) */}
          <svg
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            style={{ color: "var(--color-icon-grey)" }}
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M9 9l6 6M15 9l-6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
