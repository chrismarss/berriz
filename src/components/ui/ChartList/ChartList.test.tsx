import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { ChartList } from "./ChartList";
import type { ChartItem } from "./ChartList";

const ITEMS: ChartItem[] = [
  {
    rank: 1,
    rankChange: 0,
    song: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
    albumImageUrl: "https://example.com/album1.jpg",
  },
  {
    rank: 2,
    rankChange: 1,
    song: "어떻게 이별까지 사랑하겠어",
    artist: "AKMU (악뮤)",
  },
  { rank: 3, rankChange: -1, song: "후기", artist: "아이유 (IU)" },
];

// ─── 렌더링 ─────────────────────────────────────────────

describe("ChartList — 렌더링", () => {
  it("탭 목록이 렌더링된다", () => {
    render(<ChartList items={ITEMS} />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
  });

  it("3개 탭이 렌더링된다 (TOP 100, POP, 아티스트)", () => {
    render(<ChartList items={ITEMS} />);
    expect(screen.getAllByRole("tab")).toHaveLength(3);
    expect(screen.getByRole("tab", { name: "TOP 100" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "POP" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "아티스트" })).toBeInTheDocument();
  });

  it("기본 탭은 TOP 100이다", () => {
    render(<ChartList items={ITEMS} />);
    expect(screen.getByRole("tab", { name: "TOP 100" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "POP" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("defaultTab=pop 이면 POP 탭이 선택된다", () => {
    render(<ChartList items={ITEMS} defaultTab="pop" />);
    expect(screen.getByRole("tab", { name: "POP" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("순위 아이템이 렌더링된다", () => {
    render(<ChartList items={ITEMS} />);
    expect(screen.getByText("기쁨, 슬픔, 아름다운 마음")).toBeInTheDocument();
    expect(screen.getAllByText("AKMU (악뮤)")).toHaveLength(2);
    expect(screen.getByText("후기")).toBeInTheDocument();
  });

  it("셔플듣기 버튼이 렌더링된다", () => {
    render(<ChartList items={ITEMS} />);
    expect(
      screen.getByRole("button", { name: "셔플듣기" }),
    ).toBeInTheDocument();
  });

  it("더보기 버튼이 렌더링된다", () => {
    render(<ChartList items={ITEMS} />);
    expect(screen.getByRole("button", { name: "더보기" })).toBeInTheDocument();
  });

  it("albumImageUrl이 있는 아이템에 img가 렌더링된다", () => {
    render(<ChartList items={ITEMS} />);
    const img = screen.getByRole("img", { name: "기쁨, 슬픔, 아름다운 마음" });
    expect(img).toHaveAttribute("src", "https://example.com/album1.jpg");
  });
});

// ─── 탭 인터랙션 ─────────────────────────────────────────

describe("ChartList — 탭 인터랙션", () => {
  it("POP 탭 클릭 시 aria-selected가 변경된다", async () => {
    render(<ChartList items={ITEMS} />);
    await userEvent.click(screen.getByRole("tab", { name: "POP" }));
    expect(screen.getByRole("tab", { name: "POP" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "TOP 100" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("탭 전환 시 onTabChange가 호출된다", async () => {
    const spy = vi.fn();
    render(<ChartList items={ITEMS} onTabChange={spy} />);
    await userEvent.click(screen.getByRole("tab", { name: "아티스트" }));
    expect(spy).toHaveBeenCalledWith("artist");
  });

  it("controlled 모드에서 activeTab prop으로 선택 탭이 결정된다", () => {
    render(<ChartList items={ITEMS} activeTab="pop" />);
    expect(screen.getByRole("tab", { name: "POP" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});

// ─── 버튼 콜백 ───────────────────────────────────────────

describe("ChartList — 버튼 콜백", () => {
  it("셔플듣기 클릭 시 onShuffle이 호출된다", async () => {
    const spy = vi.fn();
    render(<ChartList items={ITEMS} onShuffle={spy} />);
    await userEvent.click(screen.getByRole("button", { name: "셔플듣기" }));
    expect(spy).toHaveBeenCalledOnce();
  });

  it("더보기 클릭 시 onMore가 호출된다", async () => {
    const spy = vi.fn();
    render(<ChartList items={ITEMS} onMore={spy} />);
    await userEvent.click(screen.getByRole("button", { name: "더보기" }));
    expect(spy).toHaveBeenCalledOnce();
  });
});

// ─── 빈 목록 ─────────────────────────────────────────────

describe("ChartList — 빈 목록", () => {
  it("items가 비어있어도 크래시 없이 렌더링된다", () => {
    render(<ChartList items={[]} />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
  });
});
