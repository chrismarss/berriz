import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent } from "@storybook/test";
import { useState } from "react";
import { Tabs, TabPanel } from "./Tabs";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-782";

const DEFAULT_ITEMS = [
  { value: "all", label: "전체" },
  { value: "popular", label: "인기순" },
  { value: "recent", label: "최신순" },
  { value: "disabled", label: "비활성", disabled: true },
];

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["lg", "md", "sm"],
      description: "탭 크기 (lg=48px / md=44px / sm=40px)",
    },
    fullWidth: {
      control: { type: "boolean" },
      description: "탭 리스트가 컨테이너 전체 너비를 차지할지 여부",
    },
    value: {
      control: false,
      description: "현재 선택된 탭 value",
    },
    onChange: {
      control: false,
      description: "탭 선택 시 호출되는 콜백",
    },
  },
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "언더라인 방식의 탭 컴포넌트. size(lg/md/sm)와 fullWidth를 지원하며 ARIA tablist/tab/tabpanel 패턴을 준수합니다.",
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 인터랙티브 래퍼 ─────────────────────────────────────

function ControlledTabs(
  props: Omit<React.ComponentProps<typeof Tabs>, "value" | "onChange"> & {
    defaultValue?: string;
  },
) {
  const { defaultValue = "all", ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  return <Tabs {...rest} value={value} onChange={setValue} />;
}

// ─── Stories ────────────────────────────────────────────

export const Default: Story = {
  name: "기본 (md)",
  render: (args) => (
    <ControlledTabs
      items={DEFAULT_ITEMS}
      size={args.size}
      fullWidth={args.fullWidth}
    />
  ),
  args: {
    size: "md",
    fullWidth: false,
    items: DEFAULT_ITEMS,
    value: "all",
    onChange: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // tablist 존재 확인
    const tablist = canvas.getByRole("tablist");
    await expect(tablist).toBeInTheDocument();

    // tab 버튼 개수 확인
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs).toHaveLength(4);

    // 첫 번째 탭이 선택 상태
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    // 두 번째 탭 클릭
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[0]).toHaveAttribute("aria-selected", "false");

    // 비활성 탭은 disabled
    await expect(tabs[3]).toBeDisabled();
  },
};

export const SizeLarge: Story = {
  name: "크기 — Large (48px)",
  render: () => <ControlledTabs items={DEFAULT_ITEMS} size="lg" />,
  args: {
    size: "lg",
    fullWidth: false,
    items: DEFAULT_ITEMS,
    value: "all",
    onChange: () => {},
  },
};

export const SizeMedium: Story = {
  name: "크기 — Medium (44px)",
  render: () => <ControlledTabs items={DEFAULT_ITEMS} size="md" />,
  args: {
    size: "md",
    fullWidth: false,
    items: DEFAULT_ITEMS,
    value: "all",
    onChange: () => {},
  },
};

export const SizeSmall: Story = {
  name: "크기 — Small (40px)",
  render: () => <ControlledTabs items={DEFAULT_ITEMS} size="sm" />,
  args: {
    size: "sm",
    fullWidth: false,
    items: DEFAULT_ITEMS,
    value: "all",
    onChange: () => {},
  },
};

export const FullWidth: Story = {
  name: "Full Width",
  render: () => (
    <div style={{ width: 360 }}>
      <ControlledTabs
        items={[
          { value: "tab1", label: "탭 1" },
          { value: "tab2", label: "탭 2" },
          { value: "tab3", label: "탭 3" },
        ]}
        size="md"
        fullWidth
      />
    </div>
  ),
  args: {
    size: "md",
    fullWidth: true,
    items: DEFAULT_ITEMS,
    value: "tab1",
    onChange: () => {},
  },
};

export const WithPanel: Story = {
  name: "탭 + 패널 조합",
  render: () => {
    const items = [
      { value: "overview", label: "개요" },
      { value: "detail", label: "상세정보" },
      { value: "review", label: "리뷰" },
    ];
    const [active, setActive] = useState("overview");

    return (
      <div
        style={{
          width: 360,
          fontFamily: "var(--font-family)",
        }}
      >
        <Tabs items={items} value={active} onChange={setActive} size="md" />
        {items.map((item) => (
          <TabPanel key={item.value} hidden={item.value !== active}>
            <p
              style={{
                margin: 0,
                fontSize: "var(--font-size-13)",
                color: "var(--color-text-primary-black)",
              }}
            >
              {item.label} 탭의 내용입니다.
            </p>
          </TabPanel>
        ))}
      </div>
    );
  },
  args: {
    size: "md",
    fullWidth: false,
    items: DEFAULT_ITEMS,
    value: "overview",
    onChange: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");

    // 두 번째 탭 클릭 → 두 번째 패널이 보여야 함
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");

    const panels = canvas.getAllByRole("tabpanel");
    // hidden이 아닌 패널이 하나여야 함
    const visiblePanels = panels.filter((p) => !p.hidden);
    await expect(visiblePanels).toHaveLength(1);
  },
};

export const AllSizes: Story = {
  name: "전체 크기 비교",
  render: () => {
    const sizes: Array<{ size: "lg" | "md" | "sm"; label: string }> = [
      { size: "lg", label: "Large (48px)" },
      { size: "md", label: "Medium (44px)" },
      { size: "sm", label: "Small (40px)" },
    ];
    const items = [
      { value: "a", label: "탭 A" },
      { value: "b", label: "탭 B" },
      { value: "c", label: "탭 C", disabled: true },
    ];

    return (
      <div
        data-testid="all-sizes"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-xl)",
          padding: "var(--spacing-xl)",
          backgroundColor: "var(--color-surface-white)",
        }}
      >
        {sizes.map(({ size, label }) => (
          <div key={size}>
            <p
              style={{
                margin: "0 0 var(--spacing-xs) 0",
                fontFamily: "var(--font-family)",
                fontSize: "var(--font-size-12)",
                color: "var(--color-text-grey)",
              }}
            >
              {label}
            </p>
            <ControlledTabs items={items} size={size} defaultValue="a" />
          </div>
        ))}
      </div>
    );
  },
  args: {
    size: "md",
    fullWidth: false,
    items: DEFAULT_ITEMS,
    value: "a",
    onChange: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("all-sizes")).toBeInTheDocument();
    const tablists = canvas.getAllByRole("tablist");
    await expect(tablists).toHaveLength(3);
  },
};
