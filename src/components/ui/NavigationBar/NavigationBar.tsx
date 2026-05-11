import type { CSSProperties } from "react";
import { Icon, type IconName } from "../Icon";

// ─── 타입 ──────────────────────────────────────────────

export interface NavigationBarItem {
  /** 탭 고유 값 */
  value: string;
  /** 탭 레이블 */
  label: string;
  /** 아이콘 이름 (Icon 컴포넌트의 IconName) */
  icon: IconName;
  /** 비활성화 여부 */
  disabled?: boolean;
}

export interface NavigationBarProps {
  /** 네비게이션 아이템 목록 (최소 2개, 최대 5개 권장) */
  items: NavigationBarItem[];
  /** 현재 선택된 아이템의 value */
  value: string;
  /** 아이템 선택 시 호출 */
  onChange: (value: string) => void;
  /** 접근성 레이블 */
  "aria-label"?: string;
}

// ─── 스타일 상수 ────────────────────────────────────────

const containerStyle: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  alignItems: "stretch",
  width: "100%",
  backgroundColor: "var(--color-surface-white)",
  borderTop: `1px solid var(--color-border-divider)`,
  boxShadow: "var(--shadow-small)",
  // Safe area inset 대응 (모바일)
  paddingBottom: "env(safe-area-inset-bottom, 0px)",
};

// ─── NavigationBar 컴포넌트 ─────────────────────────────

export function NavigationBar({
  items,
  value,
  onChange,
  "aria-label": ariaLabel = "하단 네비게이션",
}: NavigationBarProps) {
  return (
    <nav aria-label={ariaLabel} style={containerStyle}>
      {items.map((item) => {
        const isActive = item.value === value;
        const isDisabled = item.disabled ?? false;

        const iconColor = isDisabled
          ? "var(--color-icon-disabled)"
          : isActive
            ? "var(--color-icon-accent)"
            : "var(--color-icon-grey)";

        const textColor = isDisabled
          ? "var(--color-text-disabled)"
          : isActive
            ? "var(--color-text-accent)"
            : "var(--color-text-grey)";

        const itemStyle: CSSProperties = {
          // 레이아웃
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "var(--spacing-xxs)",
          // 여백
          paddingTop: "var(--spacing-xs)",
          paddingBottom: "var(--spacing-xs)",
          // 배경
          backgroundColor: "transparent",
          // 텍스트
          fontFamily: "var(--font-family)",
          fontSize: "var(--font-size-10)",
          fontWeight: isActive
            ? "var(--font-weight-semibold)"
            : ("var(--font-weight-regular)" as CSSProperties["fontWeight"]),
          lineHeight: "var(--line-height-14)",
          color: textColor,
          // 버튼 리셋
          border: "none",
          outline: "none",
          cursor: isDisabled ? "not-allowed" : "pointer",
          userSelect: "none",
          // 전환
          transition: "color 0.15s ease",
          WebkitTapHighlightColor: "transparent",
        };

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-disabled={isDisabled}
            disabled={isDisabled}
            onClick={() => {
              if (!isDisabled) onChange(item.value);
            }}
            style={itemStyle}
          >
            {/* 액티브 인디케이터 */}
            <span
              aria-hidden="true"
              style={{
                display: "block",
                width: isActive ? "var(--spacing-xl)" : "0px",
                height: "2px",
                backgroundColor: isActive
                  ? "var(--color-border-accent)"
                  : "transparent",
                borderRadius: "var(--radius-xxs)",
                marginBottom: "var(--spacing-xxs)",
                transition: "width 0.2s ease",
              }}
            />

            {/* 아이콘 */}
            <Icon
              name={item.icon}
              size="lg"
              color={iconColor}
              aria-hidden="true"
            />

            {/* 레이블 */}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
