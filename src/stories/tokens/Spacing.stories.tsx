import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88?node-id=10-1274";

// ─── 데이터 ───────────────────────────────────────────
const SPACING_TOKENS = [
  { name: "--spacing-xxs", label: "spacing-xxs", value: "4px" },
  { name: "--spacing-xs", label: "spacing-xs", value: "8px" },
  { name: "--spacing-sm", label: "spacing-sm", value: "12px" },
  { name: "--spacing-md", label: "spacing-md", value: "16px" },
  { name: "--spacing-lg", label: "spacing-lg", value: "20px" },
  { name: "--spacing-xl", label: "spacing-xl", value: "24px" },
  { name: "--spacing-2xl", label: "spacing-2xl", value: "32px" },
  { name: "--spacing-3xl", label: "spacing-3xl", value: "40px" },
] as const;

const RADIUS_TOKENS = [
  { name: "--radius-none", label: "radius-none", value: "0px" },
  { name: "--radius-xxs", label: "radius-xxs", value: "2px" },
  { name: "--radius-xs", label: "radius-xs", value: "4px" },
  { name: "--radius-sm", label: "radius-sm", value: "8px" },
  { name: "--radius-lg", label: "radius-lg", value: "16px" },
] as const;

const SHADOW_TOKENS = [
  {
    name: "--shadow-small",
    label: "shadow-small",
    value: "0 2px 4px rgba(0,0,0,0.05)",
  },
  {
    name: "--shadow-medium",
    label: "shadow-medium",
    value: "0 4px 12px rgba(0,0,0,0.08)",
  },
  {
    name: "--shadow-large",
    label: "shadow-large",
    value: "0 8px 24px rgba(0,0,0,0.12)",
  },
] as const;

// ─── 공통 스타일 ───────────────────────────────────────
const label12: React.CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--font-size-12)",
  lineHeight: "var(--line-height-16)",
};
const label10: React.CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--font-size-10)",
  lineHeight: "var(--line-height-14)",
};
const ROW: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "var(--spacing-md)",
  padding: "var(--spacing-sm) var(--spacing-md)",
  borderBottom: "1px solid var(--color-border-divider)",
};
const NAME_COL: React.CSSProperties = { width: 180, flexShrink: 0 };
const VALUE_COL: React.CSSProperties = { width: 56, flexShrink: 0 };

// ─── Spacing 행 ────────────────────────────────────────
function SpacingRow({ token }: { token: (typeof SPACING_TOKENS)[number] }) {
  return (
    <div style={ROW}>
      <span
        style={{ ...label12, ...VALUE_COL, color: "var(--color-text-grey)" }}
      >
        {token.value}
      </span>
      <code
        style={{
          ...label12,
          ...NAME_COL,
          fontWeight: "var(--font-weight-semibold)" as string,
          color: "var(--color-text-primary-black)",
        }}
      >
        {token.name}
      </code>
      {/* Bar track */}
      <div
        style={{
          flex: 1,
          height: 16,
          backgroundColor: "var(--color-grey-100)",
          borderRadius: "var(--radius-xxs)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `var(${token.name})`,
            backgroundColor: "var(--color-primary-500)",
            borderRadius: "var(--radius-xxs)",
          }}
        />
      </div>
    </div>
  );
}

// ─── Radius 행 ─────────────────────────────────────────
function RadiusRow({ token }: { token: (typeof RADIUS_TOKENS)[number] }) {
  return (
    <div style={ROW}>
      <span
        style={{ ...label12, ...VALUE_COL, color: "var(--color-text-grey)" }}
      >
        {token.value}
      </span>
      <code
        style={{
          ...label12,
          ...NAME_COL,
          fontWeight: "var(--font-weight-semibold)" as string,
          color: "var(--color-text-primary-black)",
        }}
      >
        {token.name}
      </code>
      <div
        style={{
          width: 64,
          height: 36,
          backgroundColor: "var(--color-primary-100)",
          border: "2px solid var(--color-primary-500)",
          borderRadius: `var(${token.name})`,
        }}
      />
      <span style={{ ...label10, color: "var(--color-text-grey)" }}>
        ← border-radius
      </span>
    </div>
  );
}

// ─── Shadow 행 ─────────────────────────────────────────
function ShadowRow({ token }: { token: (typeof SHADOW_TOKENS)[number] }) {
  return (
    <div style={{ ...ROW, padding: "var(--spacing-md)" }}>
      <code
        style={{
          ...label12,
          width: 200,
          flexShrink: 0,
          fontWeight: "var(--font-weight-semibold)" as string,
          color: "var(--color-text-primary-black)",
        }}
      >
        {token.name}
      </code>
      <span style={{ ...label10, flex: 1, color: "var(--color-text-grey)" }}>
        {token.value}
      </span>
      <div
        style={{
          width: 128,
          height: 40,
          backgroundColor: "var(--color-surface-white)",
          borderRadius: "var(--radius-sm)",
          boxShadow: `var(${token.name})`,
          flexShrink: 0,
        }}
      />
    </div>
  );
}

// ─── 섹션 헤더 ─────────────────────────────────────────
function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div
      style={{
        padding: "var(--spacing-md) var(--spacing-md) 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-semibold)" as string,
          color: "var(--color-text-primary-black)",
        }}
      >
        {title}
      </span>
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-grey)",
        }}
      >
        {desc}
      </span>
    </div>
  );
}

// ─── SpacingGuide 컴포넌트 ─────────────────────────────
function SpacingGuide() {
  return (
    <div
      data-testid="spacing-guide"
      style={{
        padding: "var(--spacing-xl)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        backgroundColor: "var(--color-surface-white)",
        fontFamily: "var(--font-family)",
      }}
    >
      {/* Spacing */}
      <section>
        <SectionHeader title="Spacing" desc="레이아웃 기본 간격 단위" />
        <div
          style={{
            marginTop: "var(--spacing-sm)",
            border: "1px solid var(--color-border-default)",
            borderRadius: "var(--radius-sm)",
            overflow: "hidden",
          }}
        >
          {SPACING_TOKENS.map((token) => (
            <SpacingRow key={token.name} token={token} />
          ))}
        </div>
      </section>

      {/* Radius */}
      <section>
        <SectionHeader title="Radius" desc="카드·버튼 모서리 반경" />
        <div
          style={{
            marginTop: "var(--spacing-sm)",
            border: "1px solid var(--color-border-default)",
            borderRadius: "var(--radius-sm)",
            overflow: "hidden",
          }}
        >
          {RADIUS_TOKENS.map((token) => (
            <RadiusRow key={token.name} token={token} />
          ))}
        </div>
      </section>

      {/* Shadow */}
      <section>
        <SectionHeader title="Shadow" desc="카드·버튼 그림자 효과" />
        <div
          style={{
            marginTop: "var(--spacing-sm)",
            border: "1px solid var(--color-border-default)",
            borderRadius: "var(--radius-sm)",
            overflow: "hidden",
            backgroundColor: "var(--color-surface-grey)",
          }}
        >
          {SHADOW_TOKENS.map((token) => (
            <ShadowRow key={token.name} token={token} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── SpacingScale 컴포넌트 (Story 전용) ───────────────
function SpacingScale() {
  return (
    <div
      data-testid="spacing-boxes"
      style={{
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
        fontFamily: "var(--font-family)",
      }}
    >
      <p
        style={{
          margin: "0 0 var(--spacing-md)",
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-semibold)" as string,
          color: "var(--color-text-primary-black)",
        }}
      >
        스페이싱 박스 시각화
      </p>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-sm)",
        }}
      >
        {SPACING_TOKENS.map((token) => (
          <div
            key={token.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--spacing-md)",
            }}
          >
            {/* 실제 크기 박스 */}
            <div
              style={{
                width: `var(${token.name})`,
                height: `var(${token.name})`,
                backgroundColor: "var(--color-surface-accent)",
                borderRadius: "var(--radius-xxs)",
                flexShrink: 0,
              }}
            />
            <code
              style={{
                fontSize: "var(--font-size-12)",
                color: "var(--color-text-primary-black)",
                fontWeight: "var(--font-weight-semibold)" as string,
                width: 160,
              }}
            >
              {token.name}
            </code>
            <span
              style={{
                fontSize: "var(--font-size-12)",
                color: "var(--color-text-grey)",
              }}
            >
              {token.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Stories ──────────────────────────────────────────
const meta = {
  title: "Tokens/Spacing",
  component: SpacingGuide,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Spacing · Radius · Shadow 토큰. 레이아웃 일관성을 위해 하드코딩 대신 이 변수를 사용합니다.",
      },
    },
  },
} satisfies Meta<typeof SpacingGuide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  name: "전체 (Spacing + Radius + Shadow)",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("spacing-guide")).toBeInTheDocument();
    await expect(canvas.getByText("Spacing")).toBeInTheDocument();
    await expect(canvas.getByText("Radius")).toBeInTheDocument();
    await expect(canvas.getByText("Shadow")).toBeInTheDocument();
  },
};

export const Boxes: Story = {
  name: "스페이싱 박스",
  render: () => <SpacingScale />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("spacing-boxes")).toBeInTheDocument();
  },
};
