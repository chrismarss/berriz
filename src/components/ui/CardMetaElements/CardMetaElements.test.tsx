import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlayOverlay, CardTitle, CardImage } from "./CardMetaElements";

// ─── PlayOverlay ──────────────────────────────────────────
describe("PlayOverlay", () => {
  it("재생 버튼 렌더링", () => {
    render(<PlayOverlay />);
    expect(screen.getByRole("button", { name: "재생" })).toBeInTheDocument();
  });

  it("커스텀 aria-label 적용", () => {
    render(<PlayOverlay aria-label="음악 재생" />);
    expect(
      screen.getByRole("button", { name: "음악 재생" }),
    ).toBeInTheDocument();
  });

  it("onClick 콜백 호출", () => {
    const onClick = vi.fn();
    render(<PlayOverlay onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("default 상태 — 흰색 테두리", () => {
    const { container } = render(<PlayOverlay state="default" />);
    const btn = container.querySelector("button")!;
    expect(btn.style.border).toContain("var(--color-icon-white)");
  });

  it("hover 상태 — secondary(green) 테두리", () => {
    const { container } = render(<PlayOverlay state="hover" />);
    const btn = container.querySelector("button")!;
    expect(btn.style.border).toContain("var(--color-icon-secondary)");
  });

  it("마우스 진입 시 hover 스타일", () => {
    const { container } = render(<PlayOverlay />);
    const btn = container.querySelector("button")!;
    fireEvent.mouseEnter(btn);
    expect(btn.style.border).toContain("var(--color-icon-secondary)");
  });

  it("마우스 이탈 시 default 스타일 복원", () => {
    const { container } = render(<PlayOverlay />);
    const btn = container.querySelector("button")!;
    fireEvent.mouseEnter(btn);
    fireEvent.mouseLeave(btn);
    expect(btn.style.border).toContain("var(--color-icon-white)");
  });

  it("SVG 아이콘 렌더링", () => {
    const { container } = render(<PlayOverlay />);
    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(container.querySelector("polygon")).toBeInTheDocument();
  });
});

// ─── CardTitle ────────────────────────────────────────────
describe("CardTitle", () => {
  it("텍스트 렌더링", () => {
    render(<CardTitle>안녕</CardTitle>);
    expect(screen.getByText("안녕")).toBeInTheDocument();
  });

  it("default 상태 — 밑줄 없음", () => {
    const { container } = render(<CardTitle state="default">안녕</CardTitle>);
    expect(container.querySelector("span")!.style.borderBottom).toBe("none");
  });

  it("focus 상태 — 밑줄 표시", () => {
    const { container } = render(<CardTitle state="focus">안녕</CardTitle>);
    expect(container.querySelector("span")!.style.borderBottom).toContain(
      "var(--color-border-grey)",
    );
  });

  it("포커스 이벤트 — 밑줄 적용", () => {
    const { container } = render(<CardTitle>안녕</CardTitle>);
    const el = container.querySelector("span")!;
    fireEvent.focus(el);
    expect(el.style.borderBottom).toContain("var(--color-border-grey)");
  });

  it("블러 이벤트 — 밑줄 제거", () => {
    const { container } = render(<CardTitle>안녕</CardTitle>);
    const el = container.querySelector("span")!;
    fireEvent.focus(el);
    fireEvent.blur(el);
    expect(el.style.borderBottom).toBe("none");
  });

  it("onFocus / onBlur 콜백 호출", () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    const { container } = render(
      <CardTitle onFocus={onFocus} onBlur={onBlur}>
        안녕
      </CardTitle>,
    );
    const el = container.querySelector("span")!;
    fireEvent.focus(el);
    expect(onFocus).toHaveBeenCalledTimes(1);
    fireEvent.blur(el);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it("tabIndex=0으로 포커스 가능", () => {
    const { container } = render(<CardTitle>안녕</CardTitle>);
    expect(container.querySelector("span")!.tabIndex).toBe(0);
  });
});

// ─── CardImage ────────────────────────────────────────────
describe("CardImage", () => {
  it("이미지 렌더링", () => {
    render(<CardImage src="/test.jpg" alt="테스트 이미지" />);
    expect(
      screen.getByRole("img", { name: "테스트 이미지" }),
    ).toBeInTheDocument();
  });

  it("size=sm → 156×156", () => {
    const { container } = render(<CardImage src="/test.jpg" size="sm" />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.style.width).toBe("156px");
    expect(wrapper.style.height).toBe("156px");
  });

  it("size=md → 223×148", () => {
    const { container } = render(<CardImage src="/test.jpg" size="md" />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.style.width).toBe("223px");
    expect(wrapper.style.height).toBe("148px");
  });

  it("기본 size=sm", () => {
    const { container } = render(<CardImage src="/test.jpg" />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.style.width).toBe("156px");
  });

  it("src 속성 전달", () => {
    render(<CardImage src="/my-image.jpg" alt="이미지" />);
    const img = screen.getByRole("img", { name: "이미지" }) as HTMLImageElement;
    expect(img.src).toContain("/my-image.jpg");
  });

  it("alt 미지정 시 빈 문자열", () => {
    const { container } = render(<CardImage src="/test.jpg" />);
    expect(container.querySelector("img")!.alt).toBe("");
  });
});
