import type { Meta, StoryObj } from "@storybook/react";
import { within, expect, userEvent } from "@storybook/test";
import { Button, type ButtonVariant, type ButtonSize } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-479";

const VARIANTS: ButtonVariant[] = ["filled", "outline"];
const SIZES: ButtonSize[] = ["lg", "md", "sm"];

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: VARIANTS,
      description: "filled (기본 그린) / outline (외곽선)",
    },
    size: {
      control: "radio",
      options: SIZES,
      description: "lg=52px / md=40px / sm=24px",
    },
    disabled: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "메인 액션 버튼. `variant`로 filled/outline을, `size`로 lg/md/sm을 선택합니다.",
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 기본 ─────────────────────────────────────────────
export const Default: Story = {
  name: "기본 (filled lg)",
  args: { variant: "filled", size: "lg", children: "Button" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Button" });
    await expect(btn).toBeInTheDocument();
    await expect(btn).not.toBeDisabled();
  },
};

// ─── Variant ─────────────────────────────────────────
export const Filled: Story = {
  name: "filled",
  args: { variant: "filled", size: "lg", children: "Button" },
};

export const Outline: Story = {
  name: "outline",
  args: { variant: "outline", size: "lg", children: "Button" },
};

// ─── Size ────────────────────────────────────────────
export const SizeLg: Story = {
  name: "size=lg",
  args: { variant: "filled", size: "lg", children: "Button" },
};

export const SizeMd: Story = {
  name: "size=md",
  args: { variant: "filled", size: "md", children: "Button" },
};

export const SizeSm: Story = {
  name: "size=sm",
  args: { variant: "filled", size: "sm", children: "Button" },
};

// ─── Disabled ─────────────────────────────────────────
export const FilledDisabled: Story = {
  name: "filled · disabled",
  args: { variant: "filled", size: "lg", disabled: true, children: "Button" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button")).toBeDisabled();
  },
};

export const OutlineDisabled: Story = {
  name: "outline · disabled",
  args: { variant: "outline", size: "lg", disabled: true, children: "Button" },
};

// ─── 전체 변형 그리드 ─────────────────────────────────
export const AllVariants: Story = {
  name: "전체 변형",
  render: () => (
    <div
      data-testid="button-grid"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {VARIANTS.map((variant) => (
        <div key={variant}>
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--color-text-grey)",
              marginBottom: "var(--spacing-md)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {variant}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--spacing-md)",
              flexWrap: "wrap",
            }}
          >
            {SIZES.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {size.toUpperCase()}
              </Button>
            ))}
            <Button variant={variant} size="lg" disabled>
              Disabled
            </Button>
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("button-grid")).toBeInTheDocument();
    const buttons = canvas.getAllByRole("button");
    await expect(buttons.length).toBeGreaterThanOrEqual(6);
  },
};

// ─── 인터랙션 ─────────────────────────────────────────
export const InteractionTest: Story = {
  name: "클릭 인터랙션",
  args: { variant: "filled", size: "lg", children: "클릭해 보세요" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button");
    await userEvent.hover(btn);
    await userEvent.click(btn);
    await expect(btn).toBeInTheDocument();
  },
};
