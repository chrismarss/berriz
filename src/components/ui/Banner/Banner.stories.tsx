import type { Meta, StoryObj } from "@storybook/react";
import { within, expect, userEvent } from "@storybook/test";
import { Banner } from "./Banner";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%AC%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-976";

const PLACEHOLDER_VERTICAL =
  "https://placehold.co/236x315/374d0d/ffffff?text=Artist";
const PLACEHOLDER_HORIZONTAL =
  "https://placehold.co/280x188/131927/ffffff?text=Event";

const meta = {
  title: "UI/Banner",
  component: Banner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "이벤트/프로모션 배너 컴포넌트. " +
          "vertical(아티스트 이미지+텍스트 오버레이) / horizontal(이미지만) 두 방향을 지원합니다.",
      },
    },
  },
  argTypes: {
    orientation: { control: "radio", options: ["vertical", "horizontal"] },
    label: { control: "text" },
    title: { control: "text" },
    description: { control: "text" },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Vertical — 기본",
  args: {
    orientation: "vertical",
    imageSrc: PLACEHOLDER_VERTICAL,
    imageAlt: "홍이삭",
    label: "Melon Event",
    title: "홍이삭",
    description: "단독 콘서트 'Sway' 초대 이벤트",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Melon Event")).toBeInTheDocument();
    await expect(canvas.getByText("홍이삭")).toBeInTheDocument();
    await expect(
      canvas.getByText("단독 콘서트 'Sway' 초대 이벤트"),
    ).toBeInTheDocument();
  },
};

export const VerticalLabelOnly: Story = {
  name: "Vertical — 라벨만",
  args: {
    orientation: "vertical",
    imageSrc: PLACEHOLDER_VERTICAL,
    imageAlt: "이벤트 배너",
    label: "Melon Event",
    title: "아티스트명",
  },
};

export const VerticalNoOverlay: Story = {
  name: "Vertical — 텍스트 없음",
  args: {
    orientation: "vertical",
    imageSrc: PLACEHOLDER_VERTICAL,
    imageAlt: "이벤트 배너",
  },
};

export const Horizontal: Story = {
  name: "Horizontal — 기본",
  args: {
    orientation: "horizontal",
    imageSrc: PLACEHOLDER_HORIZONTAL,
    imageAlt: "뮤지컬 베토벤 배너",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("img", { name: "뮤지컬 베토벤 배너" }),
    ).toBeInTheDocument();
  },
};

export const VerticalClickable: Story = {
  name: "Vertical — 클릭 인터랙션",
  args: {
    orientation: "vertical",
    imageSrc: PLACEHOLDER_VERTICAL,
    imageAlt: "홍이삭",
    label: "Melon Event",
    title: "홍이삭",
    description: "단독 콘서트 'Sway' 초대 이벤트",
    onClick: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByRole("button");
    await expect(banner).toBeInTheDocument();
    await userEvent.click(banner);
    await expect(banner).toBeInTheDocument();
  },
};

export const HorizontalClickable: Story = {
  name: "Horizontal — 클릭 인터랙션",
  args: {
    orientation: "horizontal",
    imageSrc: PLACEHOLDER_HORIZONTAL,
    imageAlt: "뮤지컬 베토벤 배너",
    onClick: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByRole("button");
    await expect(banner).toBeInTheDocument();
    await userEvent.click(banner);
    await expect(banner).toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  name: "All Variants",
  args: { imageSrc: PLACEHOLDER_VERTICAL },
  render: () => (
    <div
      data-testid="all-banner-variants"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xl)",
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-light-grey)",
      }}
    >
      <div
        style={{ display: "flex", gap: "var(--spacing-md)", flexWrap: "wrap" }}
      >
        <Banner
          orientation="vertical"
          imageSrc={PLACEHOLDER_VERTICAL}
          imageAlt="Vertical 기본"
          label="Melon Event"
          title="홍이삭"
          description="단독 콘서트 'Sway' 초대 이벤트"
        />
        <Banner
          orientation="vertical"
          imageSrc={PLACEHOLDER_VERTICAL}
          imageAlt="Vertical 클릭"
          label="Melon Event"
          title="홍이삭"
          description="단독 콘서트 'Sway' 초대 이벤트"
          onClick={() => {}}
        />
        <Banner
          orientation="vertical"
          imageSrc={PLACEHOLDER_VERTICAL}
          imageAlt="Vertical 오버레이 없음"
        />
      </div>
      <div
        style={{ display: "flex", gap: "var(--spacing-md)", flexWrap: "wrap" }}
      >
        <Banner
          orientation="horizontal"
          imageSrc={PLACEHOLDER_HORIZONTAL}
          imageAlt="Horizontal 기본"
        />
        <Banner
          orientation="horizontal"
          imageSrc={PLACEHOLDER_HORIZONTAL}
          imageAlt="Horizontal 클릭"
          onClick={() => {}}
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("all-banner-variants")).toBeInTheDocument();
    const images = canvas.getAllByRole("img");
    await expect(images.length).toBeGreaterThanOrEqual(5);
  },
};
