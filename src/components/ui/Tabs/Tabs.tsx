import { useId } from "react";

// ─── 타입 ──────────────────────────────────────────────

export type TabSize = "lg" | "md" | "sm";

export interface TabItem {
  /** 탭 고유 값 (value와 key로 사용) */
  value: string;
  /** 탭에 표시되는 레이블 */
  label: string;
  /** 비활성화 여부 */
  disabled?: boolean;
}

export interface TabsProps {
  /** 탭 목록 */
  items: TabItem[];
  /** 현재 선택된 탭의 value */
  value: string;
  /** 탭 선택 시 호출 */
  onChange: (value: string) => void;
  /** 탭 크기: lg=48px / md=44px / sm=40px (기본값: md) */
  size?: TabSize;
  /** 전체 너비 차지 여부 */
  fullWidth?: boolean;
  /** 접근성 레이블 */
  "aria-label"?: string;
}

// ─── 사이즈 설정 ────────────────────────────────────────

const SIZE_CONFIG: Record<
  TabSize,
  {
    height: string;
    fontSize: string;
    lineHeight: string;
    paddingH: string;
  }
> = {
  lg: {
    height: "48px",
    fontSize: "var(--font-size-15)",
    lineHeight: "var(--line-height-18)",
    paddingH: "var(--spacing-md)",
  },
  md: {
    height: "44px",
    fontSize: "var(--font-size-13)",
    lineHeight: "var(--line-height-16)",
    paddingH: "var(--spacing-sm)",
  },
  sm: {
    height: "40px",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--line-height-16)",
    paddingH: "var(--spacing-xs)",
  },
};

// ─── Tabs 컴포넌트 ──────────────────────────────────────

export function Tabs({
  items,
  value,
  onChange,
  size = "md",
  fullWidth = false,
  "aria-label": ariaLabel = "탭",
}: TabsProps) {
  const uid = useId();
  const cfg = SIZE_CONFIG[size];

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        display: "flex",
        alignItems: "stretch",
        borderBottom: `1px solid var(--color-border-default)`,
        width: fullWidth ? "100%" : "auto",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {items.map((item) => {
        const isActive = item.value === value;
        const isDisabled = item.disabled ?? false;

        return (
          <button
            key={item.value}
            id={`${uid}-tab-${item.value}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={`${uid}-panel-${item.value}`}
            aria-disabled={isDisabled}
            disabled={isDisabled}
            tabIndex={isActive ? 0 : -1}
            onClick={() => {
              if (!isDisabled) onChange(item.value);
            }}
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: cfg.height,
              paddingLeft: cfg.paddingH,
              paddingRight: cfg.paddingH,
              flex: fullWidth ? 1 : undefined,
              // 배경
              backgroundColor: "transparent",
              // 텍스트
              fontFamily: "var(--font-family)",
              fontSize: cfg.fontSize,
              lineHeight: cfg.lineHeight,
              fontWeight: isActive
                ? "var(--font-weight-semibold)"
                : "var(--font-weight-regular)",
              color: isDisabled
                ? "var(--color-text-disabled)"
                : isActive
                  ? "var(--color-text-primary-black)"
                  : "var(--color-text-grey)",
              // 테두리
              border: "none",
              borderBottom: isActive
                ? `2px solid var(--color-border-accent)`
                : "2px solid transparent",
              // 마진 조정 (border-bottom이 부모의 border-bottom과 겹치도록)
              marginBottom: "-1px",
              // 커서
              cursor: isDisabled ? "not-allowed" : "pointer",
              // 전환
              transition:
                "color 0.15s ease, border-color 0.15s ease, font-weight 0.15s ease",
              // 리셋
              outline: "none",
              whiteSpace: "nowrap",
              userSelect: "none",
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                const enabledItems = items.filter((i) => !i.disabled);
                const currentIdx = enabledItems.findIndex(
                  (i) => i.value === value,
                );
                if (currentIdx === -1) return;
                const nextIdx =
                  e.key === "ArrowRight"
                    ? (currentIdx + 1) % enabledItems.length
                    : (currentIdx - 1 + enabledItems.length) %
                      enabledItems.length;
                onChange(enabledItems[nextIdx].value);
              }
              if (e.key === "Home") {
                e.preventDefault();
                const first = items.find((i) => !i.disabled);
                if (first) onChange(first.value);
              }
              if (e.key === "End") {
                e.preventDefault();
                const last = [...items].reverse().find((i) => !i.disabled);
                if (last) onChange(last.value);
              }
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

// ─── TabPanel 컴포넌트 ──────────────────────────────────

export interface TabPanelProps {
  /** Tabs 컴포넌트와 동일한 uid prefix (선택사항 — 직접 id 지정 시 사용) */
  id?: string;
  /** 연결된 탭 버튼의 id */
  "aria-labelledby"?: string;
  /** 패널 내용 */
  children: React.ReactNode;
  /** 숨김 여부 */
  hidden?: boolean;
}

export function TabPanel({
  id,
  "aria-labelledby": ariaLabelledBy,
  children,
  hidden = false,
}: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={ariaLabelledBy}
      hidden={hidden}
      style={{
        padding: "var(--spacing-md)",
      }}
    >
      {children}
    </div>
  );
}
