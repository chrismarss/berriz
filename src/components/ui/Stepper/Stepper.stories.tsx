import type { Meta, StoryObj } from "@storybook/react";
import { within, expect, userEvent } from "@storybook/test";
import { Stepper } from "./Stepper";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-842";

const meta = {
  title: "UI/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  argTypes: {
    prevDisabled: {
      control: "boolean",
      description: "이전 버튼 비활성화",
    },
    nextDisabled: {
      control: "boolean",
      description: "다음 버튼 비활성화",
    },
    onPrev: { action: "onPrev" },
    onNext: { action: "onNext" },
  },
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "이전/다음 네비게이션 컨트롤. 좌우 화살표 버튼이 하나로 결합된 스텝퍼입니다.",
      },
    },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prev = canvas.getByRole("button", { name: "이전" });
    const next = canvas.getByRole("button", { name: "다음" });
    await expect(prev).toBeInTheDocument();
    await expect(next).toBeInTheDocument();
  },
};

export const PrevDisabled: Story = {
  name: "이전 비활성화",
  args: { prevDisabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "이전" })).toBeDisabled();
    await expect(
      canvas.getByRole("button", { name: "다음" }),
    ).not.toBeDisabled();
  },
};

export const NextDisabled: Story = {
  name: "다음 비활성화",
  args: { nextDisabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "이전" }),
    ).not.toBeDisabled();
    await expect(canvas.getByRole("button", { name: "다음" })).toBeDisabled();
  },
};

export const BothDisabled: Story = {
  name: "모두 비활성화",
  args: { prevDisabled: true, nextDisabled: true },
};

export const AllVariants: Story = {
  name: "전체 상태",
  render: () => (
    <div
      data-testid="stepper-variants"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {(
        [
          { label: "기본", props: {} },
          { label: "이전 비활성", props: { prevDisabled: true } },
          { label: "다음 비활성", props: { nextDisabled: true } },
          {
            label: "모두 비활성",
            props: { prevDisabled: true, nextDisabled: true },
          },
        ] as const
      ).map(({ label, props }) => (
        <div
          key={label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-md)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-grey)",
              width: 80,
            }}
          >
            {label}
          </span>
          <Stepper {...props} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("stepper-variants")).toBeInTheDocument();
    await expect(canvas.getAllByRole("group").length).toBe(4);
  },
};

export const InteractionTest: Story = {
  name: "클릭 인터랙션",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prev = canvas.getByRole("button", { name: "이전" });
    const next = canvas.getByRole("button", { name: "다음" });
    await userEvent.click(prev);
    await userEvent.click(next);
    await expect(prev).toBeInTheDocument();
  },
};
