import type { Meta, StoryObj } from "@storybook/react";
import { within, expect, userEvent } from "@storybook/test";
import { PlayOverlay, CardTitle, CardImage } from "./CardMetaElements";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-962";

const PLACEHOLDER_SM = "https://placehold.co/156x156";
const PLACEHOLDER_MD = "https://placehold.co/223x148";

// ─── PlayOverlay ──────────────────────────────────────────
const playMeta = {
  title: "UI/CardMetaElements/PlayOverlay",
  component: PlayOverlay,
  tags: ["autodocs"],
  argTypes: {
    state: { control: "radio", options: ["default", "hover"] },
  },
  parameters: {
    layout: "centered",
    backgrounds: { default: "dark", values: [{ name: "dark", value: "#333" }] },
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "카드 위에 올라가는 재생 버튼 오버레이. default=흰색 테두리, hover=green 테두리.",
      },
    },
  },
} satisfies Meta<typeof PlayOverlay>;

export default playMeta;
type PlayStory = StoryObj<typeof playMeta>;

export const PlayDefault: PlayStory = {
  name: "PlayOverlay — default",
  args: { state: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "재생" });
    await expect(btn).toBeInTheDocument();
  },
};

export const PlayHover: PlayStory = {
  name: "PlayOverlay — hover",
  args: { state: "hover" },
};

export const AllOverlayStates: PlayStory = {
  name: "PlayOverlay — 전체 상태",
  render: () => (
    <div
      data-testid="play-overlay-states"
      style={{
        display: "flex",
        gap: "var(--spacing-lg)",
        alignItems: "center",
        padding: "var(--spacing-xl)",
        backgroundColor: "#333",
      }}
    >
      {(["default", "hover"] as const).map((state) => (
        <div
          key={state}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <PlayOverlay state={state} />
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              color: "#aaa",
            }}
          >
            {state}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("play-overlay-states")).toBeInTheDocument();
    await expect(canvas.getAllByRole("button").length).toBe(2);
  },
};

export const CardTitleDefault: PlayStory = {
  name: "CardTitle — default",
  render: () => (
    <div
      style={{
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      <CardTitle>안녕</CardTitle>
    </div>
  ),
};

export const CardTitleFocus: PlayStory = {
  name: "CardTitle — focus",
  render: () => (
    <div
      style={{
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      <CardTitle state="focus">안녕</CardTitle>
    </div>
  ),
};

export const CardTitleInteraction: PlayStory = {
  name: "CardTitle — 포커스 인터랙션",
  render: () => (
    <div
      data-testid="card-title-wrap"
      style={{
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      <CardTitle>클릭해 보세요</CardTitle>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByTestId("card-title-wrap").querySelector("span")!;
    await userEvent.click(el);
    await expect(el).toBeInTheDocument();
  },
};

export const CardImageSm: PlayStory = {
  name: "CardImage — sm (156×156)",
  render: () => <CardImage src={PLACEHOLDER_SM} alt="앨범 커버" size="sm" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("img", { name: "앨범 커버" }),
    ).toBeInTheDocument();
  },
};

export const CardImageMd: PlayStory = {
  name: "CardImage — md (223×148)",
  render: () => <CardImage src={PLACEHOLDER_MD} alt="카드 이미지" size="md" />,
};

export const AllImageSizes: PlayStory = {
  name: "CardImage — 전체 사이즈",
  render: () => (
    <div
      data-testid="image-sizes"
      style={{
        display: "flex",
        gap: "var(--spacing-lg)",
        alignItems: "flex-start",
        padding: "var(--spacing-xl)",
        backgroundColor: "var(--color-surface-white)",
      }}
    >
      {(["sm", "md"] as const).map((size) => (
        <div
          key={size}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-xs)",
          }}
        >
          <CardImage
            src={size === "sm" ? PLACEHOLDER_SM : PLACEHOLDER_MD}
            alt={`${size} 이미지`}
            size={size}
          />
          <span
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-grey)",
            }}
          >
            {size === "sm" ? "156×156" : "223×148"}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("image-sizes")).toBeInTheDocument();
    await expect(canvas.getAllByRole("img").length).toBe(2);
  },
};
