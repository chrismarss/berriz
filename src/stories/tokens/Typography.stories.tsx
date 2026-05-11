import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88?node-id=10-986";

// ─── 데이터 ───────────────────────────────────────────
// Figma Typography Guide 기준 (node 10:986)
// CSS 토큰이 없는 값(11px, 14px, 20px 등)은 가장 가까운 토큰으로 매핑
const TEXT_SCALE = [
  {
    role: "H1. Headline",
    sizeVar: "--font-size-17",
    weightVar: "--font-weight-bold",
    lineHeightVar: "--line-height-58", // Figma: 28 → 토큰 없음, 58 사용(가장 큰 lh)
    figmaSpec: "17px / Bold / lh 28",
    category: "Text Font",
  },
  {
    role: "H2. Headline",
    sizeVar: "--font-size-15",
    weightVar: "--font-weight-bold",
    lineHeightVar: "--line-height-18",
    figmaSpec: "15px / Bold / lh 18",
    category: "Text Font",
  },
  {
    role: "S1. Subtitle",
    sizeVar: "--font-size-15",
    weightVar: "--font-weight-semibold",
    lineHeightVar: "--line-height-18", // Figma: 20 → 가장 가까운 18
    figmaSpec: "15px / SemiBold / lh 20",
    category: "Text Font",
  },
  {
    role: "B1. Body",
    sizeVar: "--font-size-13",
    weightVar: "--font-weight-bold",
    lineHeightVar: "--line-height-18", // Figma: 20 → 가장 가까운 18
    figmaSpec: "13px / Bold / lh 20",
    category: "Text Font",
  },
  {
    role: "B2. Body",
    sizeVar: "--font-size-13",
    weightVar: "--font-weight-regular",
    lineHeightVar: "--line-height-16",
    figmaSpec: "13px / Regular / lh 16",
    category: "Text Font",
  },
  {
    role: "B3. Body",
    sizeVar: "--font-size-12",
    weightVar: "--font-weight-bold",
    lineHeightVar: "--line-height-16",
    figmaSpec: "12px / Bold / lh 16",
    category: "Text Font",
  },
  {
    role: "B4. Body",
    sizeVar: "--font-size-12",
    weightVar: "--font-weight-regular",
    lineHeightVar: "--line-height-16",
    figmaSpec: "12px / Regular / lh 16",
    category: "Text Font",
  },
  {
    role: "C1. Caption",
    sizeVar: "--font-size-12", // Figma: 11px → 토큰 없음, 12px 사용
    weightVar: "--font-weight-regular",
    lineHeightVar: "--line-height-18",
    figmaSpec: "11px / Regular / lh 18  ⚠ 11px 토큰 없음",
    category: "Text Font",
  },
  {
    role: "C2. Caption",
    sizeVar: "--font-size-10",
    weightVar: "--font-weight-semibold",
    lineHeightVar: "--line-height-14",
    figmaSpec: "10px / SemiBold / lh 13",
    category: "Text Font",
  },
  {
    role: "C3. Caption",
    sizeVar: "--font-size-10",
    weightVar: "--font-weight-regular",
    lineHeightVar: "--line-height-14",
    figmaSpec: "10px / Regular / lh 13",
    category: "Text Font",
  },
] as const;

const BUTTON_SCALE = [
  {
    role: "Button M",
    sizeVar: "--font-size-13", // Figma: 14px → 토큰 없음, 13px 사용
    weightVar: "--font-weight-regular",
    lineHeightVar: "--line-height-16",
    figmaSpec: "14px / Regular / lh auto  ⚠ 14px 토큰 없음",
  },
  {
    role: "Button S",
    sizeVar: "--font-size-12", // Figma: 11px → 토큰 없음, 12px 사용
    weightVar: "--font-weight-regular",
    lineHeightVar: "--line-height-18",
    figmaSpec: "11px / Regular / lh 18 / ls -0.5  ⚠ 11px 토큰 없음",
  },
] as const;

const SAMPLE_TEXT = "가나다 ABC 123 — The quick brown fox";

// ─── 타입스케일 행 ─────────────────────────────────────
function TypeRow({
  role,
  sizeVar,
  weightVar,
  lineHeightVar,
  figmaSpec,
}: {
  role: string;
  sizeVar: string;
  weightVar: string;
  lineHeightVar: string;
  figmaSpec: string;
}) {
  const hasWarning = figmaSpec.includes("⚠");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 220px 260px",
        alignItems: "center",
        gap: "var(--spacing-md)",
        padding: "var(--spacing-sm) var(--spacing-md)",
        borderBottom: "1px solid var(--color-border-divider)",
      }}
    >
      {/* 샘플 텍스트 */}
      <div>
        <div
          style={{
            fontFamily: "var(--font-family)",
            fontSize: `var(${sizeVar})`,
            fontWeight: `var(${weightVar})`,
            lineHeight: `var(${lineHeightVar})`,
            color: "var(--color-text-primary-black)",
          }}
        >
          {SAMPLE_TEXT}
        </div>
        <div
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--font-size-10)",
            color: "var(--color-text-grey)",
            marginTop: 2,
          }}
        >
          {role}
        </div>
      </div>

      {/* CSS 변수명 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <code
          style={{
            fontFamily: "monospace",
            fontSize: "var(--font-size-10)",
            color: "var(--color-text-primary-black)",
          }}
        >
          {sizeVar}
        </code>
        <code
          style={{
            fontFamily: "monospace",
            fontSize: "var(--font-size-10)",
            color: "var(--color-text-grey)",
          }}
        >
          {weightVar}
        </code>
        <code
          style={{
            fontFamily: "monospace",
            fontSize: "var(--font-size-10)",
            color: "var(--color-text-grey)",
          }}
        >
          {lineHeightVar}
        </code>
      </div>

      {/* Figma 스펙 */}
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--font-size-10)",
          color: hasWarning
            ? "var(--color-text-warning)"
            : "var(--color-text-grey)",
          lineHeight: "var(--line-height-16)",
        }}
      >
        {figmaSpec}
      </span>
    </div>
  );
}

// ─── 섹션 헤더 ─────────────────────────────────────────
function TableHeader() {
  const headStyle: React.CSSProperties = {
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-10)",
    fontWeight: "var(--font-weight-semibold)" as string,
    color: "var(--color-text-grey)",
    padding: "var(--spacing-xs) var(--spacing-md)",
    borderBottom: "1px solid var(--color-border-default)",
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 220px 260px",
        gap: "var(--spacing-md)",
        backgroundColor: "var(--color-surface-grey)",
      }}
    >
      <span style={headStyle}>샘플 텍스트 / 역할</span>
      <span style={headStyle}>CSS 변수</span>
      <span style={headStyle}>Figma 스펙</span>
    </div>
  );
}

// ─── TypeScale 컴포넌트 ────────────────────────────────
function TypeScale() {
  return (
    <div
      data-testid="type-scale"
      style={{
        padding: "var(--spacing-xl)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        backgroundColor: "var(--color-surface-white)",
        fontFamily: "var(--font-family)",
      }}
    >
      {/* Text Font */}
      <section>
        <p
          style={{
            margin: "0 0 var(--spacing-xs)",
            fontSize: "var(--font-size-13)",
            fontWeight: "var(--font-weight-semibold)" as string,
            color: "var(--color-text-primary-black)",
          }}
        >
          Text Font
        </p>
        <p
          style={{
            margin: "0 0 var(--spacing-md)",
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
          }}
        >
          본문 · 제목 · 자막 · 캡션 타입스케일 (Pretendard 기준)
        </p>
        <div
          style={{
            border: "1px solid var(--color-border-default)",
            borderRadius: "var(--radius-sm)",
            overflow: "hidden",
          }}
        >
          <TableHeader />
          {TEXT_SCALE.map((row) => (
            <TypeRow key={row.role} {...row} />
          ))}
        </div>
      </section>

      {/* Button Font */}
      <section>
        <p
          style={{
            margin: "0 0 var(--spacing-xs)",
            fontSize: "var(--font-size-13)",
            fontWeight: "var(--font-weight-semibold)" as string,
            color: "var(--color-text-primary-black)",
          }}
        >
          Button Font
        </p>
        <p
          style={{
            margin: "0 0 var(--spacing-md)",
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
          }}
        >
          버튼 레이블 타입스케일
        </p>
        <div
          style={{
            border: "1px solid var(--color-border-default)",
            borderRadius: "var(--radius-sm)",
            overflow: "hidden",
          }}
        >
          <TableHeader />
          {BUTTON_SCALE.map((row) => (
            <TypeRow key={row.role} {...row} />
          ))}
        </div>
      </section>

      {/* 사용 가능한 토큰 요약 */}
      <section>
        <p
          style={{
            margin: "0 0 var(--spacing-md)",
            fontSize: "var(--font-size-13)",
            fontWeight: "var(--font-weight-semibold)" as string,
            color: "var(--color-text-primary-black)",
          }}
        >
          Font Token 목록
        </p>
        <div
          style={{
            display: "flex",
            gap: "var(--spacing-xl)",
            flexWrap: "wrap",
          }}
        >
          {/* Font Sizes */}
          <div>
            <p
              style={{
                margin: "0 0 var(--spacing-sm)",
                fontSize: "var(--font-size-12)",
                fontWeight: "var(--font-weight-semibold)" as string,
                color: "var(--color-text-grey)",
              }}
            >
              Font Size
            </p>
            {(
              [
                "--font-size-10",
                "--font-size-12",
                "--font-size-13",
                "--font-size-15",
                "--font-size-17",
              ] as const
            ).map((v) => (
              <div
                key={v}
                style={{
                  marginBottom: "var(--spacing-xs)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--spacing-sm)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: `var(${v})`,
                    fontWeight: "var(--font-weight-regular)",
                    color: "var(--color-text-primary-black)",
                    display: "inline-block",
                    width: 200,
                  }}
                >
                  {SAMPLE_TEXT.slice(0, 16)}
                </span>
                <code
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--font-size-10)",
                    color: "var(--color-text-grey)",
                  }}
                >
                  {v}
                </code>
              </div>
            ))}
          </div>

          {/* Font Weights */}
          <div>
            <p
              style={{
                margin: "0 0 var(--spacing-sm)",
                fontSize: "var(--font-size-12)",
                fontWeight: "var(--font-weight-semibold)" as string,
                color: "var(--color-text-grey)",
              }}
            >
              Font Weight
            </p>
            {(
              [
                { v: "--font-weight-regular", label: "Regular (400)" },
                { v: "--font-weight-semibold", label: "SemiBold (600)" },
                { v: "--font-weight-bold", label: "Bold (700)" },
              ] as const
            ).map(({ v, label }) => (
              <div
                key={v}
                style={{
                  marginBottom: "var(--spacing-xs)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--spacing-sm)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-13)",
                    fontWeight: `var(${v})`,
                    color: "var(--color-text-primary-black)",
                    width: 160,
                  }}
                >
                  가나다 ABC 123
                </span>
                <code
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--font-size-10)",
                    color: "var(--color-text-grey)",
                  }}
                >
                  {label}
                </code>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Stories ──────────────────────────────────────────
const meta = {
  title: "Tokens/Typography",
  component: TypeScale,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Pretendard 기반 타입스케일. Figma Typography Guide (node 10:986) 기준으로 추출.",
      },
    },
  },
} satisfies Meta<typeof TypeScale>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextFont: Story = {
  name: "Text Font 스케일",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("type-scale")).toBeInTheDocument();
    await expect(canvas.getByText("Text Font")).toBeInTheDocument();
    await expect(canvas.getByText("Button Font")).toBeInTheDocument();
  },
};

export const FontTokens: Story = {
  name: "토큰 목록",
  render: () => {
    const singleSection = (
      <div
        data-testid="font-tokens"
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
          Font Token 목록
        </p>
        <div
          style={{
            display: "flex",
            gap: "var(--spacing-xl)",
            flexWrap: "wrap",
          }}
        >
          <div>
            <p
              style={{
                margin: "0 0 var(--spacing-sm)",
                fontSize: "var(--font-size-12)",
                fontWeight: "var(--font-weight-semibold)" as string,
                color: "var(--color-text-grey)",
              }}
            >
              Font Size
            </p>
            {(
              [
                "--font-size-10",
                "--font-size-12",
                "--font-size-13",
                "--font-size-15",
                "--font-size-17",
              ] as const
            ).map((v) => (
              <div
                key={v}
                style={{
                  marginBottom: "var(--spacing-sm)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--spacing-md)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: `var(${v})`,
                    color: "var(--color-text-primary-black)",
                    display: "inline-block",
                    width: 200,
                  }}
                >
                  가나다 ABC 123
                </span>
                <code
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--font-size-10)",
                    color: "var(--color-text-grey)",
                  }}
                >
                  {v}
                </code>
              </div>
            ))}
          </div>
          <div>
            <p
              style={{
                margin: "0 0 var(--spacing-sm)",
                fontSize: "var(--font-size-12)",
                fontWeight: "var(--font-weight-semibold)" as string,
                color: "var(--color-text-grey)",
              }}
            >
              Font Weight
            </p>
            {[
              { v: "--font-weight-regular" as const, label: "Regular (400)" },
              { v: "--font-weight-semibold" as const, label: "SemiBold (600)" },
              { v: "--font-weight-bold" as const, label: "Bold (700)" },
            ].map(({ v, label }) => (
              <div
                key={v}
                style={{
                  marginBottom: "var(--spacing-sm)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--spacing-md)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-15)",
                    fontWeight: `var(${v})`,
                    color: "var(--color-text-primary-black)",
                    width: 200,
                  }}
                >
                  가나다 ABC 123
                </span>
                <code
                  style={{
                    fontFamily: "monospace",
                    fontSize: "var(--font-size-10)",
                    color: "var(--color-text-grey)",
                  }}
                >
                  {label}
                </code>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
    return singleSection;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("font-tokens")).toBeInTheDocument();
  },
};
