import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Card } from "./Card";

const defaultProps = {
  title: "테스트 카드",
  imageSrc: "https://placehold.co/156x156",
  imageAlt: "테스트 이미지",
};

// ─── 렌더링 ───────────────────────────────────────────────

describe("Card — 렌더링", () => {
  it("title이 렌더링된다", () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText("테스트 카드")).toBeInTheDocument();
  });

  it("subtitle이 렌더링된다", () => {
    render(<Card {...defaultProps} subtitle="부제목" />);
    expect(screen.getByText("부제목")).toBeInTheDocument();
  });

  it("subtitle 미지정 시 렌더링되지 않는다", () => {
    render(<Card {...defaultProps} />);
    expect(screen.queryByText("부제목")).not.toBeInTheDocument();
  });

  it("badge가 렌더링된다", () => {
    render(<Card {...defaultProps} badge="NEW" />);
    expect(screen.getByText("NEW")).toBeInTheDocument();
  });

  it("badge 미지정 시 렌더링되지 않는다", () => {
    render(<Card {...defaultProps} />);
    expect(screen.queryByText("NEW")).not.toBeInTheDocument();
  });

  it("이미지가 렌더링된다", () => {
    render(<Card {...defaultProps} />);
    expect(
      screen.getByRole("img", { name: "테스트 이미지" }),
    ).toBeInTheDocument();
  });
});

// ─── 레이아웃 ─────────────────────────────────────────────

describe("Card — layout", () => {
  it("vertical 레이아웃 기본값", () => {
    const { container } = render(<Card {...defaultProps} />);
    const article = container.querySelector("article")!;
    expect(article.style.flexDirection).toBe("column");
  });

  it("horizontal 레이아웃 적용", () => {
    const { container } = render(
      <Card {...defaultProps} layout="horizontal" />,
    );
    const article = container.querySelector("article")!;
    expect(article.style.flexDirection).toBe("row");
  });
});

// ─── 클릭 인터랙션 ────────────────────────────────────────

describe("Card — 클릭 인터랙션", () => {
  it("onClick 미지정 시 role=article", () => {
    const { container } = render(<Card {...defaultProps} />);
    const article = container.querySelector("article")!;
    expect(article.getAttribute("role")).toBe("article");
  });

  it("onClick 지정 시 role=button", () => {
    render(<Card {...defaultProps} onClick={() => {}} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("onClick 핸들러 호출", () => {
    const onClick = vi.fn();
    render(<Card {...defaultProps} onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Enter 키로 onClick 호출", () => {
    const onClick = vi.fn();
    render(<Card {...defaultProps} onClick={onClick} />);
    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Space 키로 onClick 호출", () => {
    const onClick = vi.fn();
    render(<Card {...defaultProps} onClick={onClick} />);
    fireEvent.keyDown(screen.getByRole("button"), { key: " " });
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

// ─── disabled ─────────────────────────────────────────────

describe("Card — disabled", () => {
  it("disabled=true 시 aria-disabled 설정", () => {
    render(<Card {...defaultProps} onClick={() => {}} disabled />);
    const card = screen.getByRole("button");
    expect(card).toHaveAttribute("aria-disabled", "true");
  });

  it("disabled=true 시 onClick 호출 안 됨", () => {
    const onClick = vi.fn();
    const { container } = render(
      <Card {...defaultProps} onClick={onClick} disabled />,
    );
    // disabled 카드는 role=button이 아니고 article
    const article = container.querySelector("article")!;
    fireEvent.click(article);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("disabled=true 시 opacity 0.5", () => {
    const { container } = render(<Card {...defaultProps} disabled />);
    const article = container.querySelector("article")!;
    expect(article.style.opacity).toBe("0.5");
  });
});

// ─── 재생 버튼 ────────────────────────────────────────────

describe("Card — showPlayButton", () => {
  it("showPlayButton=false 시 재생 버튼 없음 (기본)", () => {
    render(<Card {...defaultProps} />);
    expect(
      screen.queryByRole("button", { name: /재생/ }),
    ).not.toBeInTheDocument();
  });

  it("showPlayButton=true 시 재생 버튼 존재", () => {
    render(<Card {...defaultProps} showPlayButton />);
    expect(
      screen.getByRole("button", { name: "테스트 카드 재생" }),
    ).toBeInTheDocument();
  });

  it("onPlay 핸들러 호출", () => {
    const onPlay = vi.fn();
    render(<Card {...defaultProps} showPlayButton onPlay={onPlay} />);
    fireEvent.click(screen.getByRole("button", { name: "테스트 카드 재생" }));
    expect(onPlay).toHaveBeenCalledTimes(1);
  });
});

// ─── 접근성 ──────────────────────────────────────────────

describe("Card — 접근성", () => {
  it("aria-label 기본값은 title", () => {
    const { container } = render(<Card {...defaultProps} />);
    const article = container.querySelector("article")!;
    expect(article.getAttribute("aria-label")).toBe("테스트 카드");
  });

  it("aria-label 커스텀 값 적용", () => {
    const { container } = render(
      <Card {...defaultProps} aria-label="커스텀 라벨" />,
    );
    const article = container.querySelector("article")!;
    expect(article.getAttribute("aria-label")).toBe("커스텀 라벨");
  });
});
