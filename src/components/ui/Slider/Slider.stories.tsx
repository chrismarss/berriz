import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Slider } from "./Slider";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-702";

const meta = {
  title: "UI/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {
    count: {
      control: { type: "number", min: 2, max: 10 },
      description: "전체 슬라이드 수 (마지막 dot은 항상 paused)",
    },
    activeIndex: {
      control: { type: "number", min: 0 },
      description: "활성 dot의 0-based 인덱스",
    },
  },
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "슬라이드 위치를 나타내는 dot 인디케이터. 마지막 dot은 항상 paused(⏸) 상태입니다.",
      },
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본 (index=1)",
  args: { count: 5, activeIndex: 0 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole("group");
    await expect(group).toBeInTheDocument();
    await expect(group.querySelectorAll("svg").length).toBe(5);
  },
};

export const Index2: Story = {
  name: "index=2",
  args: { count: 5, activeIndex: 1 },
};

export const Index3: Story = {
  name: "index=3",
  args: { count: 5, activeIndex: 2 },
};

export const Index4: Story = {
  name: "index=4",
  args: { count: 5, activeIndex: 3 },
};

export const AllVariants: Story = {
  name: "전체 상태",
  render: () => (
    <div
      data-testid="slider-variants"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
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
              width: 60,
            }}
          >
            index={idx + 1}
          </span>
          <Slider count={5} activeIndex={idx} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("slider-variants")).toBeInTheDocument();
    await expect(canvas.getAllByRole("group").length).toBe(4);
  },
};
