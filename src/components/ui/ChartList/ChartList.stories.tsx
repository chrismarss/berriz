import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { ChartList } from "./ChartList";
import type { ChartItem, ChartTab } from "./ChartList";

const SAMPLE_ITEMS: ChartItem[] = [
  {
    rank: 1,
    rankChange: 0,
    song: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
    albumImageUrl: "https://placehold.co/48x48/8ac121/ffffff?text=1",
  },
  {
    rank: 2,
    rankChange: 2,
    song: "어떻게 이별까지 사랑하겠어",
    artist: "AKMU (악뮤)",
  },
  { rank: 3, rankChange: -1, song: "후기", artist: "아이유 (IU)" },
  { rank: 4, rankChange: 0, song: "밤편지", artist: "아이유 (IU)" },
  { rank: 5, rankChange: 3, song: "Supernova", artist: "aespa" },
  { rank: 6, rankChange: -2, song: "APT.", artist: "ROSE & Bruno Mars" },
  { rank: 7, rankChange: 1, song: "Love wins all", artist: "아이유 (IU)" },
  { rank: 8, rankChange: 0, song: "Whiplash", artist: "aespa" },
  { rank: 9, rankChange: -3, song: "Spicy", artist: "aespa" },
  {
    rank: 10,
    rankChange: 4,
    song: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
];

const meta = {
  title: "UI/ChartList",
  component: ChartList,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-615",
    },
  },
  args: {
    items: SAMPLE_ITEMS,
  },
} satisfies Meta<typeof ChartList>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 기본 ─────────────────────────────────────────────────

export const Default: Story = {
  name: "기본 (TOP 100)",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tablist = canvas.getByRole("tablist");
    expect(tablist).toBeInTheDocument();

    const top100Tab = canvas.getByRole("tab", { name: "TOP 100" });
    expect(top100Tab).toHaveAttribute("aria-selected", "true");
  },
};

// ─── POP 탭 활성 ──────────────────────────────────────────

export const PopTab: Story = {
  name: "POP 탭 활성",
  args: {
    defaultTab: "pop",
  },
};

// ─── 아티스트 탭 활성 ─────────────────────────────────────

export const ArtistTab: Story = {
  name: "아티스트 탭 활성",
  args: {
    defaultTab: "artist",
  },
};

// ─── 탭 전환 인터랙션 ─────────────────────────────────────

export const TabInteraction: Story = {
  name: "탭 전환 인터랙션",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const popTab = canvas.getByRole("tab", { name: "POP" });
    await userEvent.click(popTab);
    expect(popTab).toHaveAttribute("aria-selected", "true");

    const top100Tab = canvas.getByRole("tab", { name: "TOP 100" });
    expect(top100Tab).toHaveAttribute("aria-selected", "false");
  },
};

// ─── 셔플 / 더보기 콜백 ───────────────────────────────────

export const WithCallbacks: Story = {
  name: "셔플 / 더보기 버튼",
  args: {
    onShuffle: () => alert("셔플듣기"),
    onMore: () => alert("더보기"),
  },
};

// ─── 외부 제어 (controlled) ───────────────────────────────

export const Controlled: Story = {
  name: "외부 제어 (Controlled)",
  render: (args) => {
    function ControlledWrapper() {
      const [tab, setTab] = useState<ChartTab>("top100");
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <p style={{ fontFamily: "var(--font-family)", fontSize: "12px" }}>
            현재 탭: <strong>{tab}</strong>
          </p>
          <ChartList {...args} activeTab={tab} onTabChange={setTab} />
        </div>
      );
    }
    return <ControlledWrapper />;
  },
};

// ─── 앨범 아트 없음 ───────────────────────────────────────

export const NoAlbumArt: Story = {
  name: "앨범 아트 없음 (compact)",
  args: {
    items: SAMPLE_ITEMS.map(({ albumImageUrl: _img, ...rest }) => rest),
  },
};

// ─── 짧은 목록 ────────────────────────────────────────────

export const ShortList: Story = {
  name: "짧은 목록 (3개)",
  args: {
    items: SAMPLE_ITEMS.slice(0, 3),
  },
};
