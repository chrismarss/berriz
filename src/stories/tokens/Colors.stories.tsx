import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";

const FIGMA_COLORS_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88?node-id=10-1087";
const FIGMA_SEMANTIC_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88?node-id=10-1395";

// ─── 데이터 ───────────────────────────────────────────
const PALETTES = [
  { name: "Primary", prefix: "--color-primary", darkFrom: 500 },
  { name: "Grey", prefix: "--color-grey", darkFrom: 500 },
  { name: "Red", prefix: "--color-red", darkFrom: 700 },
  { name: "Green", prefix: "--color-green", darkFrom: 500 },
  { name: "Blue", prefix: "--color-blue", darkFrom: 500 },
  { name: "Yellow", prefix: "--color-yellow", darkFrom: 900 },
] as const;

const STEPS = [900, 800, 700, 600, 500, 400, 300, 200, 100, 50] as const;

const OPACITY_STEPS = [
  "100",
  "90",
  "80",
  "70",
  "60",
  "50",
  "40",
  "30",
  "20",
  "10",
] as const;

const SEMANTIC_GROUPS = [
  {
    name: "Surface",
    desc: "배경 및 표면 컬러 — 카드, 페이지 배경, 강조 영역",
    tokens: [
      { var: "--color-surface-white", ref: "--color-white-100" },
      { var: "--color-surface-grey", ref: "--color-grey-100" },
      { var: "--color-surface-light-grey", ref: "--color-grey-50" },
      { var: "--color-surface-accent", ref: "--color-primary-500" },
      { var: "--color-surface-active", ref: "--color-primary-600" },
      { var: "--color-surface-pressed", ref: "--color-primary-700" },
      { var: "--color-surface-secondary", ref: "--color-green-500" },
      { var: "--color-surface-black", ref: "--color-black-100" },
    ],
  },
  {
    name: "Text",
    desc: "텍스트 컬러 — 주요/보조 텍스트, 링크, 상태별",
    tokens: [
      { var: "--color-text-primary-black", ref: "--color-black-100" },
      { var: "--color-text-primary-white", ref: "--color-white-100" },
      { var: "--color-text-grey", ref: "--color-grey-600" },
      { var: "--color-text-secondary-dark-grey", ref: "--color-grey-700" },
      { var: "--color-text-disabled", ref: "--color-grey-400" },
      { var: "--color-text-accent", ref: "--color-primary-500" },
      { var: "--color-text-light-grey", ref: "--color-grey-300" },
      { var: "--color-text-success", ref: "--color-primary-500" },
      { var: "--color-text-info", ref: "--color-blue-500" },
      { var: "--color-text-warning", ref: "--color-yellow-500" },
      { var: "--color-text-error", ref: "--color-red-500" },
      { var: "--color-text-secondary", ref: "--color-green-500" },
    ],
  },
  {
    name: "Icon",
    desc: "아이콘 컬러 — 상태(성공/에러/경고/정보)와 강조",
    tokens: [
      { var: "--color-icon-white", ref: "--color-white-100" },
      { var: "--color-icon-black", ref: "--color-black-100" },
      { var: "--color-icon-accent", ref: "--color-primary-500" },
      { var: "--color-icon-grey", ref: "--color-grey-600" },
      { var: "--color-icon-light-grey", ref: "--color-grey-300" },
      { var: "--color-icon-success", ref: "--color-primary-500" },
      { var: "--color-icon-info", ref: "--color-blue-500" },
      { var: "--color-icon-warning", ref: "--color-yellow-500" },
      { var: "--color-icon-error", ref: "--color-red-500" },
      { var: "--color-icon-secondary", ref: "--color-green-500" },
      { var: "--color-icon-disabled", ref: "--color-grey-400" },
    ],
  },
  {
    name: "Border",
    desc: "Stroke/Divider 컬러 — 구분선, 포커스, 비활성",
    tokens: [
      { var: "--color-border-default", ref: "--color-grey-200" },
      { var: "--color-border-divider", ref: "--color-grey-100" },
      { var: "--color-border-accent", ref: "--color-primary-500" },
      { var: "--color-border-focused", ref: "--color-primary-800" },
      { var: "--color-border-secondary", ref: "--color-green-500" },
      { var: "--color-border-grey", ref: "--color-grey-600" },
      { var: "--color-border-disabled", ref: "--color-grey-400" },
    ],
  },
] as const;

// ─── 공통 스타일 상수 ──────────────────────────────────
const S = {
  label: {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-10)",
    lineHeight: "var(--line-height-14)",
  },
  body: {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-12)",
    lineHeight: "var(--line-height-16)",
  },
  section: {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-13)",
    fontWeight: "var(--font-weight-semibold)" as string,
    color: "var(--color-text-primary-black)",
  },
} as const;

// ─── 팔레트 스워치 ─────────────────────────────────────
function PaletteSwatch({
  variable,
  step,
  dark,
}: {
  variable: string;
  step: number | string;
  dark: boolean;
}) {
  return (
    <div
      style={{
        flex: 1,
        height: 100,
        backgroundColor: `var(${variable})`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "var(--spacing-xs)",
        gap: 2,
      }}
    >
      <span
        style={{
          ...S.label,
          fontWeight: "var(--font-weight-bold)" as string,
          color: dark ? "var(--color-white-100)" : "var(--color-black-100)",
        }}
      >
        {step}
      </span>
      <span
        style={{
          ...S.label,
          color: dark ? "var(--color-white-60)" : "var(--color-black-60)",
          letterSpacing: "-0.01em",
        }}
      >
        {variable}
      </span>
    </div>
  );
}

// ─── 시맨틱 컬러 행 ────────────────────────────────────
function SemanticRow({ token }: { token: { var: string; ref: string } }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-md)",
        padding: "var(--spacing-xs) var(--spacing-md)",
        borderBottom: "1px solid var(--color-border-divider)",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "var(--radius-xs)",
          backgroundColor: `var(${token.var})`,
          border: "1px solid var(--color-border-default)",
          flexShrink: 0,
        }}
      />
      <code
        style={{
          ...S.body,
          fontWeight: "var(--font-weight-semibold)" as string,
          color: "var(--color-text-primary-black)",
          flex: 1,
          minWidth: 0,
        }}
      >
        {token.var}
      </code>
      <span
        style={{ ...S.body, color: "var(--color-text-grey)", flexShrink: 0 }}
      >
        → {token.ref}
      </span>
    </div>
  );
}

// ─── 팔레트 컴포넌트 ───────────────────────────────────
function ColorPalette() {
  return (
    <div
      data-testid="color-palette"
      style={{
        padding: "var(--spacing-xl)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {PALETTES.map(({ name, prefix, darkFrom }) => (
        <div key={name}>
          <p style={{ ...S.section, margin: "0 0 var(--spacing-xs)" }}>
            {name}
          </p>
          <div
            style={{
              display: "flex",
              borderRadius: "var(--radius-sm)",
              overflow: "hidden",
              border: "1px solid var(--color-border-default)",
            }}
          >
            {STEPS.map((step) => (
              <PaletteSwatch
                key={step}
                variable={`${prefix}-${step}`}
                step={step}
                dark={step >= darkFrom}
              />
            ))}
          </div>
        </div>
      ))}

      {/* White / Black opacity */}
      {(["White", "Black"] as const).map((name) => {
        const prefix = `--color-${name.toLowerCase()}`;
        return (
          <div key={name}>
            <p style={{ ...S.section, margin: "0 0 var(--spacing-xs)" }}>
              {name} (불투명도)
            </p>
            <div
              style={{
                display: "flex",
                borderRadius: "var(--radius-sm)",
                overflow: "hidden",
                border: "1px solid var(--color-border-default)",
                backgroundImage:
                  "repeating-conic-gradient(var(--color-grey-200) 0% 25%, var(--color-white-100) 0% 50%)",
                backgroundSize: "16px 16px",
              }}
            >
              {OPACITY_STEPS.map((step) => (
                <PaletteSwatch
                  key={step}
                  variable={`${prefix}-${step}`}
                  step={`${step}%`}
                  dark={name === "Black" && Number(step) >= 50}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── 시맨틱 컴포넌트 ───────────────────────────────────
function SemanticColors() {
  return (
    <div
      data-testid="semantic-colors"
      style={{
        padding: "var(--spacing-xl)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {SEMANTIC_GROUPS.map((group) => (
        <div key={group.name}>
          <p style={{ ...S.section, margin: "0 0 2px" }}>{group.name}</p>
          <p
            style={{
              ...S.body,
              color: "var(--color-text-grey)",
              margin: "0 0 var(--spacing-sm)",
            }}
          >
            {group.desc}
          </p>
          <div
            style={{
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border-default)",
              overflow: "hidden",
            }}
          >
            {group.tokens.map((token) => (
              <SemanticRow key={token.var} token={token} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Stories ──────────────────────────────────────────
const meta = {
  title: "Tokens/Colors",
  component: ColorPalette,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_COLORS_URL },
    docs: {
      description: {
        component:
          "Figma 변수에서 추출한 색상 토큰. Primitive 팔레트 → Semantic 참조 구조.",
      },
    },
  },
} satisfies Meta<typeof ColorPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primitives: Story = {
  name: "팔레트 (Primitives)",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("color-palette")).toBeInTheDocument();
    await expect(canvas.getByText("Primary")).toBeInTheDocument();
    await expect(canvas.getByText("Grey")).toBeInTheDocument();
  },
};

export const Semantic: Story = {
  name: "시맨틱 (Semantic)",
  parameters: { design: { type: "figma", url: FIGMA_SEMANTIC_URL } },
  render: () => <SemanticColors />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("semantic-colors")).toBeInTheDocument();
    await expect(canvas.getByText("Surface")).toBeInTheDocument();
    await expect(canvas.getByText("Text")).toBeInTheDocument();
    await expect(canvas.getByText("Icon")).toBeInTheDocument();
    await expect(canvas.getByText("Border")).toBeInTheDocument();
  },
};
