import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Icon, type IconName, type IconSize } from "./Icon";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-937";

const ALL_ICONS: IconName[] = [
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "nav-arrow-left",
  "nav-arrow-right",
  "search",
  "shuffle",
  "star",
  "ticket",
  "up",
];

const COLOR_VARIANTS: { label: string; value: string }[] = [
  { label: "default (inherit)", value: "var(--color-text-primary-black)" },
  { label: "accent (primary)", value: "var(--color-icon-accent)" },
  { label: "grey", value: "var(--color-icon-grey)" },
  { label: "light-grey (disabled)", value: "var(--color-icon-disabled)" },
  { label: "success", value: "var(--color-icon-success)" },
  { label: "info", value: "var(--color-icon-info)" },
  { label: "warning", value: "var(--color-icon-warning)" },
  { label: "error", value: "var(--color-icon-error)" },
  { label: "secondary", value: "var(--color-icon-secondary)" },
];

// ─── Grid helpers ─────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-family)",
        fontSize: "var(--font-size-10)",
        color: "var(--color-text-grey)",
        textAlign: "center",
        display: "block",
        marginTop: "var(--spacing-xs)",
      }}
    >
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: "var(--font-family)",
        fontSize: "var(--font-size-13)",
        fontWeight: "var(--font-weight-semibold)" as string,
        color: "var(--color-text-primary-black)",
        margin: "0 0 var(--spacing-md)",
      }}
    >
      {children}
    </p>
  );
}

// ─── Stories ──────────────────────────────────────────
const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "select",
      options: ALL_ICONS,
      description: "아이콘 이름",
    },
    size: {
      control: "radio",
      options: ["sm", "lg"] satisfies IconSize[],
      description: "sm=16px / lg=24px",
    },
    color: {
      control: "text",
      description: "CSS color 또는 var(--color-*)",
    },
  },
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma 아이콘 컴포넌트. `color` prop으로 `var(--color-icon-*)` 토큰을 직접 전달합니다. 미지정 시 CSS `currentColor`를 상속합니다.",
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Default (Controls 활성) ────────────────────────────
export const Default: Story = {
  name: "기본",
  args: {
    name: "search",
    size: "lg",
    color: "var(--color-icon-accent)",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole("img", { hidden: true });
    await expect(svg).toBeInTheDocument();
  },
};

// ─── All Icons Grid ─────────────────────────────────────
export const AllIcons: Story = {
  name: "전체 아이콘",
  render: () => (
    <div
      data-testid="icon-grid"
      style={{
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      <SectionTitle>전체 아이콘 — lg (24px)</SectionTitle>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "var(--spacing-lg)",
          marginBottom: "var(--spacing-2xl)",
        }}
      >
        {ALL_ICONS.map((name) => (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "var(--spacing-md)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border-divider)",
            }}
          >
            <Icon
              name={name}
              size="lg"
              color="var(--color-text-primary-black)"
              aria-label={name}
            />
            <Label>{name}</Label>
          </div>
        ))}
      </div>

      <SectionTitle>전체 아이콘 — sm (16px)</SectionTitle>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "var(--spacing-lg)",
        }}
      >
        {ALL_ICONS.map((name) => (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "var(--spacing-md)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border-divider)",
            }}
          >
            <Icon
              name={name}
              size="sm"
              color="var(--color-text-primary-black)"
              aria-label={name}
            />
            <Label>{name} · sm</Label>
          </div>
        ))}
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("icon-grid")).toBeInTheDocument();
    await expect(canvas.getAllByRole("img").length).toBeGreaterThanOrEqual(
      ALL_ICONS.length,
    );
  },
};

// ─── Size Comparison ───────────────────────────────────
export const Sizes: Story = {
  name: "사이즈 비교",
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-2xl)",
        alignItems: "center",
        padding: "var(--spacing-xl)",
      }}
    >
      {(["arrow-up", "search", "star"] as const).map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-md)",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "var(--spacing-lg)",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "var(--spacing-xs)",
              }}
            >
              <Icon
                name={name}
                size="lg"
                color="var(--color-icon-accent)"
                aria-label={`${name} lg`}
              />
              <Label>lg · 24px</Label>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "var(--spacing-xs)",
              }}
            >
              <Icon
                name={name}
                size="sm"
                color="var(--color-icon-accent)"
                aria-label={`${name} sm`}
              />
              <Label>sm · 16px</Label>
            </div>
          </div>
          <Label>{name}</Label>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svgs = canvas.getAllByRole("img");
    await expect(svgs.length).toBe(6);
  },
};

// ─── Color Tokens ──────────────────────────────────────
export const Colors: Story = {
  name: "컬러 토큰",
  render: () => (
    <div
      data-testid="color-variants"
      style={{
        padding: "var(--spacing-xl)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-sm)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      <SectionTitle>icon 컬러 토큰 적용</SectionTitle>
      {COLOR_VARIANTS.map(({ label, value }) => (
        <div
          key={value}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-md)",
            padding: "var(--spacing-sm) var(--spacing-md)",
            borderRadius: "var(--radius-xs)",
            border: "1px solid var(--color-border-divider)",
          }}
        >
          <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
            {(["search", "star", "arrow-up"] as const).map((name) => (
              <Icon
                key={name}
                name={name}
                size="lg"
                color={value}
                aria-label={`${name} ${label}`}
              />
            ))}
          </div>
          <code
            style={{
              fontFamily: "monospace",
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-grey)",
              flex: 1,
            }}
          >
            {value}
          </code>
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-grey)",
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("color-variants")).toBeInTheDocument();
  },
};
