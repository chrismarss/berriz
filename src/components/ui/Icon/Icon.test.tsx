import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Icon } from "./Icon";

describe("Icon", () => {
  it("aria-label이 있으면 role=img 렌더링", () => {
    render(<Icon name="search" aria-label="검색" />);
    expect(screen.getByRole("img", { name: "검색" })).toBeInTheDocument();
  });

  it("aria-label 없으면 aria-hidden=true", () => {
    const { container } = render(<Icon name="star" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("size=lg → width/height 24", () => {
    const { container } = render(<Icon name="arrow-up" size="lg" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
  });

  it("size=sm → width/height 16", () => {
    const { container } = render(<Icon name="arrow-up" size="sm" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "16");
    expect(svg).toHaveAttribute("height", "16");
  });

  it("color prop이 SVG style.color에 반영됨", () => {
    const { container } = render(
      <Icon name="search" color="var(--color-icon-accent)" />,
    );
    const svg = container.querySelector("svg");
    expect(svg?.style.color).toBe("var(--color-icon-accent)");
  });

  it("모든 IconName을 오류 없이 렌더링", () => {
    const names = [
      "arrow-left",
      "arrow-right",
      "arrow-up",
      "nav-arrow-left",
      "nav-arrow-right",
      "search",
      "shuffle",
      "star",
      "ticket",
      "up",
    ] as const;

    for (const name of names) {
      const { container } = render(<Icon name={name} />);
      expect(container.querySelector("svg")).toBeTruthy();
    }
  });

  it("viewBox가 항상 0 0 24 24", () => {
    const { container } = render(<Icon name="up" />);
    expect(container.querySelector("svg")).toHaveAttribute(
      "viewBox",
      "0 0 24 24",
    );
  });
});
