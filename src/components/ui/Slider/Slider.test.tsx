import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Slider } from "./Slider";

describe("Slider", () => {
  it("count=5 → SVG 5개 렌더링", () => {
    const { container } = render(<Slider count={5} activeIndex={0} />);
    expect(container.querySelectorAll("svg").length).toBe(5);
  });

  it("role=group + aria-label 렌더링", () => {
    const { getByRole } = render(<Slider count={5} activeIndex={0} />);
    expect(
      getByRole("group", { name: "슬라이드 인디케이터" }),
    ).toBeInTheDocument();
  });

  it("커스텀 aria-label 적용", () => {
    const { getByRole } = render(
      <Slider count={5} activeIndex={0} aria-label="이미지 슬라이더" />,
    );
    expect(getByRole("group", { name: "이미지 슬라이더" })).toBeInTheDocument();
  });

  it("activeIndex dot은 채워진 원(filled circle)", () => {
    const { container } = render(<Slider count={5} activeIndex={1} />);
    const svgs = container.querySelectorAll("svg");
    // index=1 (2번째 dot)은 focus → filled circle (circle with fill attr)
    const focusSvg = svgs[1];
    const circle = focusSvg.querySelector("circle");
    expect(circle).toHaveAttribute("fill", "var(--color-text-primary-black)");
  });

  it("마지막 dot은 항상 paused (rect 2개)", () => {
    const { container } = render(<Slider count={5} activeIndex={0} />);
    const lastSvg = container.querySelectorAll("svg")[4];
    expect(lastSvg.querySelectorAll("rect").length).toBe(2);
  });

  it("default dot은 stroke만 있는 원", () => {
    const { container } = render(<Slider count={5} activeIndex={0} />);
    // index=1(2번째)은 default
    const defaultSvg = container.querySelectorAll("svg")[1];
    const circle = defaultSvg.querySelector("circle");
    expect(circle).toHaveAttribute("stroke", "var(--color-border-divider)");
    expect(defaultSvg.querySelector("rect")).toBeNull();
  });

  it("count=3 → SVG 3개", () => {
    const { container } = render(<Slider count={3} activeIndex={0} />);
    expect(container.querySelectorAll("svg").length).toBe(3);
  });

  it("activeIndex가 마지막 전 dot이면 마지막은 paused", () => {
    const { container } = render(<Slider count={4} activeIndex={2} />);
    const svgs = container.querySelectorAll("svg");
    // 2번 인덱스(3번째)는 focus, 3번 인덱스(4번째)는 paused
    expect(svgs[2].querySelector("circle[fill]")).toBeTruthy();
    expect(svgs[3].querySelectorAll("rect").length).toBe(2);
  });
});
