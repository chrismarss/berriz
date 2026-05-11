import { useState } from "react";

export type ChartTab = "top100" | "pop" | "artist";

export interface ChartItem {
  rank: number;
  /** >0: 순위 상승, <0: 하락, 0: 동일 */
  rankChange: number;
  song: string;
  artist: string;
  /** 제공 시 앨범 섬네일과 확장 레이아웃으로 표시 */
  albumImageUrl?: string;
}

export interface ChartListProps {
  items: ChartItem[];
  activeTab?: ChartTab;
  defaultTab?: ChartTab;
  onTabChange?: (tab: ChartTab) => void;
  onShuffle?: () => void;
  onMore?: () => void;
  className?: string;
}

// ─── 아이콘 ───────────────────────────────────────────────

function StarIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 1.5L9.854 5.256L14 5.859L11 8.785L11.708 12.916L8 10.967L4.292 12.916L5 8.785L2 5.859L6.146 5.256L8 1.5Z"
        fill={
          active
            ? "var(--color-icon-secondary)"
            : "var(--color-icon-light-grey)"
        }
      />
    </svg>
  );
}

// ─── 순위 변동 표시기 ─────────────────────────────────────

function RankChangeIndicator({ change }: { change: number }) {
  const arrow = change > 0 ? "▲" : change < 0 ? "▼" : "—";
  const arrowColor =
    change > 0
      ? "var(--color-text-secondary)"
      : change < 0
        ? "var(--color-text-error)"
        : "var(--color-grey-500)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-xxs)",
        overflow: "hidden",
        paddingBottom: "2px",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          fontSize: "6px",
          lineHeight: 1,
          color: arrowColor,
          flexShrink: 0,
        }}
      >
        {arrow}
      </span>
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--font-size-10)",
          lineHeight: "13px",
          fontWeight: "var(--font-weight-semibold)",
          color: "var(--color-grey-500)",
          width: "9px",
          textAlign: "center",
          flexShrink: 0,
        }}
      >
        {change === 0 ? "0" : Math.abs(change)}
      </span>
    </div>
  );
}

// ─── 앨범 썸네일 ──────────────────────────────────────────

function AlbumThumb({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: "48px",
        height: "48px",
        border: `1px solid var(--color-black-10)`,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: "absolute",
          inset: "-1px",
          width: "calc(100% + 2px)",
          height: "calc(100% + 2px)",
          objectFit: "cover",
        }}
      />
    </div>
  );
}

// ─── 순위 숫자 ────────────────────────────────────────────

function RankNumber({ rank }: { rank: number }) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: "33px",
        height: "15px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "6px",
          right: "12px",
          transform: "translateY(-50%) skewX(-14deg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--font-size-17)",
            fontWeight: "500",
            lineHeight: "28px",
            color: "var(--color-text-secondary)",
            whiteSpace: "nowrap",
          }}
        >
          {rank}
        </span>
      </div>
    </div>
  );
}

// ─── 차트 탭 아이템 ───────────────────────────────────────

interface ChartTabItemProps {
  label: string;
  active: boolean;
  icon?: React.ReactNode;
  onClick: () => void;
}

function ChartTabItem({ label, active, icon, onClick }: ChartTabItemProps) {
  return (
    <button
      role="tab"
      aria-selected={active}
      type="button"
      onClick={onClick}
      style={{
        flex: 1,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "var(--spacing-xxs)",
        paddingTop: "6px",
        paddingBottom: "6px",
        border: "none",
        borderTop: active
          ? `2px solid var(--color-border-secondary)`
          : `1px solid var(--color-border-default)`,
        marginRight: "-1px",
        backgroundColor: "transparent",
        cursor: "pointer",
        fontFamily: "var(--font-family)",
        fontSize: "var(--font-size-13)",
        fontWeight: "var(--font-weight-bold)",
        lineHeight: "var(--line-height-16)",
        color: active
          ? "var(--color-text-secondary)"
          : "var(--color-text-light-grey)",
        whiteSpace: "nowrap",
        outline: "none",
        transition: "color 0.15s ease, border-color 0.15s ease",
      }}
    >
      {icon}
      {label}
    </button>
  );
}

// ─── 순위 행 ──────────────────────────────────────────────

interface RankItemProps {
  item: ChartItem;
  isAlt: boolean;
}

function RankItem({ item, isAlt }: RankItemProps) {
  const isActive = Boolean(item.albumImageUrl);
  const bg = isAlt ? "var(--color-surface-grey)" : "var(--color-surface-white)";
  const paddingY = isActive ? "12px" : "8px";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-xs)",
        padding: `${paddingY} var(--spacing-xs)`,
        borderBottom: `1px solid var(--color-border-default)`,
        backgroundColor: bg,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <RankNumber rank={item.rank} />
      <RankChangeIndicator change={item.rankChange} />

      {isActive && item.albumImageUrl && (
        <AlbumThumb src={item.albumImageUrl} alt={item.song} />
      )}

      {isActive ? (
        <div
          style={{
            flex: "1 0 0",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            paddingTop: "2px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              fontWeight: "var(--font-weight-regular)",
              lineHeight: "var(--line-height-16)",
              color: "var(--color-text-primary-black)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {item.song}
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              fontWeight: "var(--font-weight-regular)",
              lineHeight: "15px",
              color: "var(--color-text-light-grey)",
              whiteSpace: "nowrap",
            }}
          >
            {item.artist}
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-xxs)",
            paddingTop: "2px",
            flex: 1,
            minWidth: 0,
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              fontWeight: "var(--font-weight-regular)",
              lineHeight: "var(--line-height-16)",
              color: "var(--color-text-primary-black)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "120px",
            }}
          >
            {item.song}
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              fontWeight: "var(--font-weight-regular)",
              lineHeight: "15px",
              color: "var(--color-text-light-grey)",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {item.artist}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── ChartList 메인 컴포넌트 ──────────────────────────────

export function ChartList({
  items,
  activeTab: controlledTab,
  defaultTab = "top100",
  onTabChange,
  onShuffle,
  onMore,
  className,
}: ChartListProps) {
  const [internalTab, setInternalTab] = useState<ChartTab>(defaultTab);
  const activeTab = controlledTab ?? internalTab;

  function handleTabChange(tab: ChartTab) {
    if (controlledTab === undefined) setInternalTab(tab);
    onTabChange?.(tab);
  }

  return (
    <div
      className={className}
      style={{
        width: "280px",
        border: `1px solid var(--color-border-default)`,
        backgroundColor: "var(--color-surface-white)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 탭 헤더 */}
      <div
        role="tablist"
        aria-label="차트 카테고리"
        style={{
          display: "flex",
          border: `1px solid var(--color-border-default)`,
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
        }}
      >
        <ChartTabItem
          label="TOP 100"
          active={activeTab === "top100"}
          onClick={() => handleTabChange("top100")}
        />
        <ChartTabItem
          label="POP"
          active={activeTab === "pop"}
          onClick={() => handleTabChange("pop")}
        />
        <ChartTabItem
          label="아티스트"
          active={activeTab === "artist"}
          icon={<StarIcon active={activeTab === "artist"} />}
          onClick={() => handleTabChange("artist")}
        />
      </div>

      {/* 순위 목록 */}
      <div
        role="tabpanel"
        aria-label={`${activeTab} 차트`}
        style={{ display: "flex", flexDirection: "column" }}
      >
        {items.map((item, index) => (
          <RankItem key={item.rank} item={item} isAlt={index % 2 !== 0} />
        ))}
      </div>

      {/* 하단 버튼 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--spacing-xs)",
        }}
      >
        <button
          type="button"
          onClick={onShuffle}
          style={{
            height: "24px",
            paddingLeft: "var(--spacing-xs)",
            paddingRight: "var(--spacing-xs)",
            border: `1.5px solid var(--color-border-default)`,
            backgroundColor: "var(--color-surface-light-grey)",
            fontFamily: "var(--font-family)",
            fontSize: "var(--font-size-12)",
            fontWeight: "var(--font-weight-regular)",
            lineHeight: "18px",
            color: "var(--color-text-secondary-dark-grey)",
            cursor: "pointer",
            outline: "none",
            whiteSpace: "nowrap",
          }}
        >
          셔플듣기
        </button>
        <button
          type="button"
          onClick={onMore}
          style={{
            height: "24px",
            paddingLeft: "var(--spacing-xs)",
            paddingRight: "var(--spacing-xs)",
            border: "none",
            backgroundColor: "transparent",
            fontFamily: "var(--font-family)",
            fontSize: "var(--font-size-12)",
            fontWeight: "var(--font-weight-regular)",
            lineHeight: "18px",
            color: "var(--color-text-secondary-dark-grey)",
            cursor: "pointer",
            outline: "none",
            whiteSpace: "nowrap",
          }}
        >
          더보기
        </button>
      </div>
    </div>
  );
}
