import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { NavigationBar } from "./NavigationBar";
import type { NavigationBarItem } from "./NavigationBar";

const ITEMS: NavigationBarItem[] = [
  { value: "home", label: "홈", icon: "arrow-up" },
  { value: "search", label: "검색", icon: "search" },
  { value: "ticket", label: "티켓", icon: "ticket" },
  { value: "my", label: "MY", icon: "star" },
];

describe("NavigationBar", () => {
  it("nav 요소가 렌더링된다", () => {
    render(<NavigationBar items={ITEMS} value="home" onChange={() => {}} />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("아이템 수만큼 tab 버튼이 렌더링된다", () => {
    render(<NavigationBar items={ITEMS} value="home" onChange={() => {}} />);
    expect(screen.getAllByRole("tab")).toHaveLength(4);
  });

  it("현재 value에 해당하는 탭이 aria-selected=true", () => {
    render(<NavigationBar items={ITEMS} value="search" onChange={() => {}} />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "false");
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[2]).toHaveAttribute("aria-selected", "false");
    expect(tabs[3]).toHaveAttribute("aria-selected", "false");
  });

  it("탭 클릭 시 onChange가 해당 value로 호출된다", () => {
    const handleChange = vi.fn();
    render(
      <NavigationBar items={ITEMS} value="home" onChange={handleChange} />,
    );
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[2]);
    expect(handleChange).toHaveBeenCalledOnce();
    expect(handleChange).toHaveBeenCalledWith("ticket");
  });

  it("disabled 탭 클릭 시 onChange가 호출되지 않는다", () => {
    const handleChange = vi.fn();
    const itemsWithDisabled: NavigationBarItem[] = [
      ...ITEMS.slice(0, 2),
      { value: "ticket", label: "티켓", icon: "ticket", disabled: true },
      ITEMS[3],
    ];
    render(
      <NavigationBar
        items={itemsWithDisabled}
        value="home"
        onChange={handleChange}
      />,
    );
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[2]);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("disabled 탭은 disabled 속성을 가진다", () => {
    const itemsWithDisabled: NavigationBarItem[] = [
      ITEMS[0],
      { value: "search", label: "검색", icon: "search", disabled: true },
      ITEMS[2],
      ITEMS[3],
    ];
    render(
      <NavigationBar
        items={itemsWithDisabled}
        value="home"
        onChange={() => {}}
      />,
    );
    const tabs = screen.getAllByRole("tab");
    expect(tabs[1]).toBeDisabled();
    expect(tabs[0]).not.toBeDisabled();
  });

  it("aria-label prop이 nav에 적용된다", () => {
    render(
      <NavigationBar
        items={ITEMS}
        value="home"
        onChange={() => {}}
        aria-label="메인 네비게이션"
      />,
    );
    expect(
      screen.getByRole("navigation", { name: "메인 네비게이션" }),
    ).toBeInTheDocument();
  });

  it("각 아이템의 레이블이 렌더링된다", () => {
    render(<NavigationBar items={ITEMS} value="home" onChange={() => {}} />);
    expect(screen.getByText("홈")).toBeInTheDocument();
    expect(screen.getByText("검색")).toBeInTheDocument();
    expect(screen.getByText("티켓")).toBeInTheDocument();
    expect(screen.getByText("MY")).toBeInTheDocument();
  });
});
