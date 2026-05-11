import type { Meta, StoryObj } from "@storybook/react";
import { within, expect, userEvent } from "@storybook/test";
import { Card } from "./Card";

// ─── 공통 상수 ─────────────────────────────────────────────

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%AC%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-736";

const PLACEHOLDER_SQ = "https://placehold.co/156x156/e0f7e9/00cd3c?text=Cover";
const PLACEHOLDER_LS = "https://placehold.co/223x148/e0f7e9/00cd3c?text=Thumb";

// ─── Meta ──────────────────────────────────────────────────

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "썸네일 이미지 + 텍스트 정보를 조합한 카드 컴포넌트. " +
          "vertical(정사각 이미지 상단) / horizontal(가로 이미지 좌측) 두 레이아웃을 지원합니다.",
      },
    },
  },
  argTypes: {
    layout: { control: "radio", options: ["vertical", "horizontal"] },
    showPlayButton: { control: "boolean" },
    disabled: { control: "boolean" },
    title: { control: "text" },
    subtitle: { control: "text" },
    badge: { control: "text" },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 기본 ─────────────────────────────────────────────────

export const Default: Story = {
  name: "Vertical — 기본",
  args: {
    layout: "vertical",
    title: "봄날의 플레이리스트",
    subtitle: "Various Artists",
    imageSrc: PLACEHOLDER_SQ,
    imageAlt: "앨범 커버",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("article");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("봄날의 플레이리스트")).toBeInTheDocument();
    await expect(canvas.getByText("Various Artists")).toBeInTheDocument();
  },
};

// ─── Vertical ─────────────────────────────────────────────

export const VerticalWithBadge: Story = {
  name: "Vertical — 배지 포함",
  args: {
    layout: "vertical",
    title: "힙합 차트 TOP 100",
    subtitle: "Hip-Hop",
    badge: "NEW",
    imageSrc: PLACEHOLDER_SQ,
    imageAlt: "앨범 커버",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("NEW")).toBeInTheDocument();
  },
};

export const VerticalWithPlay: Story = {
  name: "Vertical — 재생 버튼 포함",
  args: {
    layout: "vertical",
    title: "여름 바이브",
    subtitle: "DJ Mix",
    imageSrc: PLACEHOLDER_SQ,
    imageAlt: "앨범 커버",
    showPlayButton: true,
  },
};

// ─── Horizontal ───────────────────────────────────────────

export const Horizontal: Story = {
  name: "Horizontal — 기본",
  args: {
    layout: "horizontal",
    title: "최신 K-POP 모음",
    subtitle: "K-POP",
    imageSrc: PLACEHOLDER_LS,
    imageAlt: "썸네일",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("최신 K-POP 모음")).toBeInTheDocument();
    await expect(
      canvas.getByRole("img", { name: "썸네일" }),
    ).toBeInTheDocument();
  },
};

export const HorizontalWithBadge: Story = {
  name: "Horizontal — 배지 포함",
  args: {
    layout: "horizontal",
    title: "재즈의 시간",
    subtitle: "재즈 / 블루스",
    badge: "HOT",
    imageSrc: PLACEHOLDER_LS,
    imageAlt: "썸네일",
  },
};

// ─── 상태 ─────────────────────────────────────────────────

export const Disabled: Story = {
  name: "Disabled",
  args: {
    layout: "vertical",
    title: "재생 불가 트랙",
    subtitle: "서비스 준비 중",
    imageSrc: PLACEHOLDER_SQ,
    imageAlt: "앨범 커버",
    disabled: true,
    onClick: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button");
    await expect(card).toHaveAttribute("aria-disabled", "true");
  },
};

// ─── 인터랙션 ─────────────────────────────────────────────

export const Clickable: Story = {
  name: "Clickable — 클릭 인터랙션",
  args: {
    layout: "vertical",
    title: "클릭 가능한 카드",
    subtitle: "클릭해 보세요",
    imageSrc: PLACEHOLDER_SQ,
    imageAlt: "앨범 커버",
    onClick: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button");
    await expect(card).toBeInTheDocument();
    await userEvent.click(card);
    // onClick 실행 후 카드가 여전히 렌더링되어 있어야 함
    await expect(card).toBeInTheDocument();
  },
};

// ─── 전체 variant 그리드 ──────────────────────────────────

export const AllVariants: Story = {
  name: "All Variants",
  args: { title: "카드", imageSrc: PLACEHOLDER_SQ },
  render: () => (
    <div
      data-testid="all-card-variants"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xl)",
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-light-grey)",
      }}
    >
      {/* Vertical Row */}
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-md)",
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        <Card
          layout="vertical"
          title="기본 카드"
          subtitle="아티스트"
          imageSrc={PLACEHOLDER_SQ}
          imageAlt="커버"
        />
        <Card
          layout="vertical"
          title="배지 카드"
          subtitle="아티스트"
          badge="NEW"
          imageSrc={PLACEHOLDER_SQ}
          imageAlt="커버"
        />
        <Card
          layout="vertical"
          title="재생 카드"
          subtitle="아티스트"
          showPlayButton
          imageSrc={PLACEHOLDER_SQ}
          imageAlt="커버"
          onPlay={() => {}}
        />
      </div>
      {/* Horizontal Row */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-sm)",
        }}
      >
        <Card
          layout="horizontal"
          title="가로형 카드"
          subtitle="K-POP"
          imageSrc={PLACEHOLDER_LS}
          imageAlt="썸네일"
        />
        <Card
          layout="horizontal"
          title="가로형 + 배지"
          subtitle="힙합"
          badge="HOT"
          imageSrc={PLACEHOLDER_LS}
          imageAlt="썸네일"
        />
        <Card
          layout="horizontal"
          title="비활성화 카드"
          subtitle="서비스 준비 중"
          imageSrc={PLACEHOLDER_LS}
          imageAlt="썸네일"
          disabled
          onClick={() => {}}
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("all-card-variants")).toBeInTheDocument();
    const images = canvas.getAllByRole("img");
    await expect(images.length).toBeGreaterThanOrEqual(6);
  },
};
