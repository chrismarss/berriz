import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { Tabs, TabPanel } from "./Tabs";
import type { TabItem } from "./Tabs";

const ITEMS: TabItem[] = [
  { value: "a", label: "탭 A" },
  { value: "b", label: "탭 B" },
  { value: "c", label: "탭 C" },
];

const ITEMS_WITH_DISABLED: TabItem[] = [
  { value: "a", label: "탭 A" },
  { value: "b", label: "탭 B" },
  { value: "disabled", label: "비활성", disabled: true },
];

// 상태 관리가 필요한 테스트용 래퍼
function ControlledTabs(props: {
  items: TabItem[];
  defaultValue?: string;
  size?: "lg" | "md" | "sm";
  fullWidth?: boolean;
  onChangeSpy?: (v: string) => void;
}) {
  const { defaultValue = "a", onChangeSpy, ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  return (
    <Tabs
      {...rest}
      value={value}
      onChange={(v) => {
        setValue(v);
        onChangeSpy?.(v);
      }}
    />
  );
}

// ─── 렌더링 ─────────────────────────────────────────────

describe("Tabs — 렌더링", () => {
  it("tablist 역할로 렌더링된다", () => {
    render(<Tabs items={ITEMS} value="a" onChange={() => {}} />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
  });

  it("items 수만큼 tab 버튼이 렌더링된다", () => {
    render(<Tabs items={ITEMS} value="a" onChange={() => {}} />);
    expect(screen.getAllByRole("tab")).toHaveLength(3);
  });

  it("선택된 탭의 aria-selected가 true이다", () => {
    render(<Tabs items={ITEMS} value="b" onChange={() => {}} />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "false");
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[2]).toHaveAttribute("aria-selected", "false");
  });

  it("aria-label prop이 tablist에 전달된다", () => {
    render(
      <Tabs items={ITEMS} value="a" onChange={() => {}} aria-label="메뉴 탭" />,
    );
    expect(
      screen.getByRole("tablist", { name: "메뉴 탭" }),
    ).toBeInTheDocument();
  });

  it("레이블 텍스트가 탭에 표시된다", () => {
    render(<Tabs items={ITEMS} value="a" onChange={() => {}} />);
    expect(screen.getByRole("tab", { name: "탭 A" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "탭 B" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "탭 C" })).toBeInTheDocument();
  });
});

// ─── 비활성화 ────────────────────────────────────────────

describe("Tabs — 비활성화", () => {
  it("disabled 탭은 button의 disabled 속성이 true이다", () => {
    render(<Tabs items={ITEMS_WITH_DISABLED} value="a" onChange={() => {}} />);
    const disabledTab = screen.getByRole("tab", { name: "비활성" });
    expect(disabledTab).toBeDisabled();
  });

  it("disabled 탭을 클릭해도 onChange가 호출되지 않는다", async () => {
    const spy = vi.fn();
    render(
      <ControlledTabs
        items={ITEMS_WITH_DISABLED}
        defaultValue="a"
        onChangeSpy={spy}
      />,
    );
    const disabledTab = screen.getByRole("tab", { name: "비활성" });
    await userEvent.click(disabledTab);
    expect(spy).not.toHaveBeenCalled();
  });
});

// ─── 인터랙션 ────────────────────────────────────────────

describe("Tabs — 인터랙션", () => {
  it("탭 클릭 시 onChange가 해당 value와 함께 호출된다", async () => {
    const spy = vi.fn();
    render(<ControlledTabs items={ITEMS} defaultValue="a" onChangeSpy={spy} />);
    await userEvent.click(screen.getByRole("tab", { name: "탭 B" }));
    expect(spy).toHaveBeenCalledWith("b");
  });

  it("탭 클릭 시 선택 상태가 변경된다", async () => {
    render(<ControlledTabs items={ITEMS} defaultValue="a" />);
    const tabs = screen.getAllByRole("tab");
    await userEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("aria-selected", "false");
  });

  it("ArrowRight 키로 다음 탭으로 이동한다", async () => {
    const spy = vi.fn();
    render(<ControlledTabs items={ITEMS} defaultValue="a" onChangeSpy={spy} />);
    const firstTab = screen.getByRole("tab", { name: "탭 A" });
    firstTab.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(spy).toHaveBeenCalledWith("b");
  });

  it("ArrowLeft 키로 이전 탭으로 이동한다", async () => {
    const spy = vi.fn();
    render(<ControlledTabs items={ITEMS} defaultValue="b" onChangeSpy={spy} />);
    const secondTab = screen.getByRole("tab", { name: "탭 B" });
    secondTab.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(spy).toHaveBeenCalledWith("a");
  });

  it("ArrowRight 키로 마지막 탭에서 첫 번째 탭으로 순환한다", async () => {
    const spy = vi.fn();
    render(<ControlledTabs items={ITEMS} defaultValue="c" onChangeSpy={spy} />);
    const lastTab = screen.getByRole("tab", { name: "탭 C" });
    lastTab.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(spy).toHaveBeenCalledWith("a");
  });

  it("Home 키로 첫 번째 탭으로 이동한다", async () => {
    const spy = vi.fn();
    render(<ControlledTabs items={ITEMS} defaultValue="c" onChangeSpy={spy} />);
    const lastTab = screen.getByRole("tab", { name: "탭 C" });
    lastTab.focus();
    await userEvent.keyboard("{Home}");
    expect(spy).toHaveBeenCalledWith("a");
  });

  it("End 키로 마지막 탭으로 이동한다", async () => {
    const spy = vi.fn();
    render(<ControlledTabs items={ITEMS} defaultValue="a" onChangeSpy={spy} />);
    const firstTab = screen.getByRole("tab", { name: "탭 A" });
    firstTab.focus();
    await userEvent.keyboard("{End}");
    expect(spy).toHaveBeenCalledWith("c");
  });
});

// ─── 크기 ────────────────────────────────────────────────

describe("Tabs — size prop", () => {
  it.each(["lg", "md", "sm"] as const)(
    "size=%s 일 때 탭 목록이 렌더링된다",
    (size) => {
      render(<Tabs items={ITEMS} value="a" onChange={() => {}} size={size} />);
      expect(screen.getByRole("tablist")).toBeInTheDocument();
      expect(screen.getAllByRole("tab")).toHaveLength(3);
    },
  );
});

// ─── TabPanel ────────────────────────────────────────────

describe("TabPanel", () => {
  it("tabpanel 역할로 렌더링된다", () => {
    render(<TabPanel>내용</TabPanel>);
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();
  });

  it("hidden=true 일 때 패널이 숨겨진다", () => {
    render(<TabPanel hidden>숨겨진 내용</TabPanel>);
    // hidden 속성이 있는 요소는 getByRole로 찾을 수 없음
    expect(screen.queryByRole("tabpanel")).toBeNull();
  });

  it("hidden=false 일 때 패널이 표시된다", () => {
    render(<TabPanel hidden={false}>표시 내용</TabPanel>);
    expect(screen.getByRole("tabpanel")).toBeVisible();
  });

  it("Tabs와 TabPanel이 함께 동작한다", async () => {
    const items: TabItem[] = [
      { value: "x", label: "X" },
      { value: "y", label: "Y" },
    ];

    function TestCombo() {
      const [active, setActive] = useState("x");
      return (
        <>
          <Tabs items={items} value={active} onChange={setActive} />
          {items.map((item) => (
            <TabPanel key={item.value} hidden={item.value !== active}>
              {item.label} 패널
            </TabPanel>
          ))}
        </>
      );
    }

    render(<TestCombo />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("X 패널");

    await userEvent.click(screen.getByRole("tab", { name: "Y" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Y 패널");
  });
});
