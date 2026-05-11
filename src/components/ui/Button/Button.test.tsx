import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("children 렌더링", () => {
    render(<Button>확인</Button>);
    expect(screen.getByRole("button", { name: "확인" })).toBeInTheDocument();
  });

  it("기본값: variant=filled, size=lg", () => {
    const { container } = render(<Button>확인</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.style.height).toBe("52px");
    // filled default: accent green background
    expect(btn.style.backgroundColor).toBe("var(--color-surface-accent)");
  });

  it("variant=outline → 외곽선 스타일", () => {
    const { container } = render(<Button variant="outline">확인</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.style.border).toContain("var(--color-border-default)");
    expect(btn.style.backgroundColor).toBe("var(--color-surface-light-grey)");
  });

  it("size=md → 높이 40px", () => {
    const { container } = render(<Button size="md">확인</Button>);
    expect(container.querySelector("button")!.style.height).toBe("40px");
  });

  it("size=sm → 높이 24px", () => {
    const { container } = render(<Button size="sm">확인</Button>);
    expect(container.querySelector("button")!.style.height).toBe("24px");
  });

  it("disabled → 버튼 비활성화", () => {
    render(<Button disabled>확인</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("disabled=false → 버튼 활성화", () => {
    render(<Button>확인</Button>);
    expect(screen.getByRole("button")).not.toBeDisabled();
  });

  it("onClick 클릭 시 콜백 호출", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>확인</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled 상태에서 클릭 시 콜백 미호출", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        확인
      </Button>,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("filled disabled → 회색 배경", () => {
    const { container } = render(<Button disabled>확인</Button>);
    expect(container.querySelector("button")!.style.backgroundColor).toBe(
      "var(--color-surface-grey)",
    );
  });

  it("type 항상 button", () => {
    const { container } = render(<Button>확인</Button>);
    expect(container.querySelector("button")!.type).toBe("button");
  });

  it("aria-label 전달", () => {
    render(<Button aria-label="저장하기">확인</Button>);
    expect(
      screen.getByRole("button", { name: "저장하기" }),
    ).toBeInTheDocument();
  });

  it("hover 시 filled active 배경 적용", () => {
    const { container } = render(<Button>확인</Button>);
    const btn = container.querySelector("button")!;
    fireEvent.mouseEnter(btn);
    expect(btn.style.backgroundColor).toBe("var(--color-surface-active)");
  });

  it("mouseLeave 시 원래 배경 복원", () => {
    const { container } = render(<Button>확인</Button>);
    const btn = container.querySelector("button")!;
    fireEvent.mouseEnter(btn);
    fireEvent.mouseLeave(btn);
    expect(btn.style.backgroundColor).toBe("var(--color-surface-accent)");
  });
});
