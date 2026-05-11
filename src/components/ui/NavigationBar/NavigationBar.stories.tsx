import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent } from "@storybook/test";
import { useState } from "react";
import { NavigationBar } from "./NavigationBar";
import type { NavigationBarItem } from "./NavigationBar";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%AC%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-856";

// ─── 샘플 아이템 세트 ────────────────────────────────────

const ITEMS_4: NavigationBarItem[] = [
  { value: "home", label: "홈", icon: "arrow-up" },
  { value: "search", label: "검색", icon: "search" },
  { value: "ticket", label: "티켓", icon: "ticket" },
  { value: "my", label: "MY", icon: "star" },
];

const ITEMS_3: NavigationBarItem[] = [
  { value: "home", label: "홈", icon: "arrow-up" },
  { value: "search", label: "검색", icon: "search" },
  { value: "my", label: "MY", icon: "star" },
];

const ITEMS_5: NavigationBarItem[] = [
  { value: "home", label: "홈", icon: "arrow-up" },
  { value: "search", label: "검색", icon: "search" },
  { value: "ticket", label: "티켓", icon: "ticket" },
  { value: "star", label: "즐겨찾기", icon: "star" },
  { value: "my", label: "MY", icon: "shuffle" },
];

const ITEMS_WITH_DISABLED: NavigationBarItem[] = [
  { value: "home", label: "홈", icon: "arrow-up" },
  { value: "search", label: "검색", icon: "search" },
  { value: "ticket", label: "티켓", icon: "ticket", disabled: true },
  { value: "my", label: "MY", icon: "star" },
];

// ─── 인터랙티브 래퍼 ─────────────────────────────────────

function ControlledNavBar(
  props: Omit<
    React.ComponentProps<typeof NavigationBar>,
    "value" | "onChange"
  > & {
    defaultValue?: string;
  },
) {
  const { defaultValue = "home", ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  return (
    <div style={{ width: 390, position: "relative" }}>
      <NavigationBar {...rest} value={value} onChange={setValue} />
    </div>
  );
}

// ─── Meta ────────────────────────────────────────────────

const meta = {
  title: "UI/NavigationBar",
  component: NavigationBar,
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: false,
      description: "현재 선택된 아이템 value",
    },
    onChange: {
      control: false,
      description: "아이템 선택 시 호출되는 콜백",
    },
    items: {
      control: false,
      description: "네비게이션 아이템 목록 (최소 2개, 최대 5개 권장)",
    },
  },
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "모바일 앱 하단 네비게이션 바. 아이콘 + 레이블 조합으로 2~5개 아이템을 지원하며, 선택된 아이템은 accent 색상과 상단 인디케이터로 표시됩니다.",
      },
    },
  },
} satisfies Meta<typeof NavigationBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Stories ────────────────────────────────────────────

export const Default: Story = {
  name: "기본 (4탭)",
  render: (args) => <ControlledNavBar items={args.items} defaultValue="home" />,
  args: {
    items: ITEMS_4,
    value: "home",
    onChange: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // nav 요소 존재 확인
    const nav = canvas.getByRole("navigation");
    await expect(nav).toBeInTheDocument();

    // 탭 버튼 4개 확인
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs).toHaveLength(4);

    // 첫 번째 탭(홈)이 선택 상태
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[1]).toHaveAttribute("aria-selected", "false");

    // 두 번째 탭(검색) 클릭 → 선택 상태 변경
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[0]).toHaveAttribute("aria-selected", "false");
  },
};

export const ThreeTabs: Story = {
  name: "3탭",
  render: () => <ControlledNavBar items={ITEMS_3} defaultValue="home" />,
  args: {
    items: ITEMS_3,
    value: "home",
    onChange: () => {},
  },
};

export const FiveTabs: Story = {
  name: "5탭",
  render: () => <ControlledNavBar items={ITEMS_5} defaultValue="home" />,
  args: {
    items: ITEMS_5,
    value: "home",
    onChange: () => {},
  },
};

export const WithDisabled: Story = {
  name: "비활성 탭 포함",
  render: () => (
    <ControlledNavBar items={ITEMS_WITH_DISABLED} defaultValue="home" />
  ),
  args: {
    items: ITEMS_WITH_DISABLED,
    value: "home",
    onChange: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    // 세 번째 탭(티켓)이 disabled 상태
    await expect(tabs[2]).toBeDisabled();

    // disabled 탭 클릭해도 선택 변경 없음
    await userEvent.click(tabs[2]);
    await expect(tabs[2]).toHaveAttribute("aria-selected", "false");
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  },
};

export const ActiveSearch: Story = {
  name: "검색 탭 활성",
  render: () => <ControlledNavBar items={ITEMS_4} defaultValue="search" />,
  args: {
    items: ITEMS_4,
    value: "search",
    onChange: () => {},
  },
};

export const MobilePreview: Story = {
  name: "모바일 미리보기 (360px)",
  render: () => (
    <div
      style={{
        width: 360,
        height: 640,
        backgroundColor: "var(--color-surface-light-grey)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        border: `1px solid var(--color-border-default)`,
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
      }}
    >
      <ControlledNavBar items={ITEMS_4} defaultValue="home" />
    </div>
  ),
  args: {
    items: ITEMS_4,
    value: "home",
    onChange: () => {},
  },
};
