import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Stepper } from "./Stepper";

describe("Stepper", () => {
  it("이전/다음 버튼 렌더링", () => {
    render(<Stepper />);
    expect(screen.getByRole("button", { name: "이전" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "다음" })).toBeInTheDocument();
  });

  it("role=group + aria-label 기본값", () => {
    render(<Stepper />);
    expect(screen.getByRole("group", { name: "스텝퍼" })).toBeInTheDocument();
  });

  it("커스텀 aria-label 적용", () => {
    render(<Stepper aria-label="슬라이드 네비게이션" />);
    expect(
      screen.getByRole("group", { name: "슬라이드 네비게이션" }),
    ).toBeInTheDocument();
  });

  it("prevDisabled → 이전 버튼 disabled", () => {
    render(<Stepper prevDisabled />);
    expect(screen.getByRole("button", { name: "이전" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "다음" })).not.toBeDisabled();
  });

  it("nextDisabled → 다음 버튼 disabled", () => {
    render(<Stepper nextDisabled />);
    expect(screen.getByRole("button", { name: "이전" })).not.toBeDisabled();
    expect(screen.getByRole("button", { name: "다음" })).toBeDisabled();
  });

  it("onPrev 클릭 시 콜백 호출", () => {
    const onPrev = vi.fn();
    render(<Stepper onPrev={onPrev} />);
    fireEvent.click(screen.getByRole("button", { name: "이전" }));
    expect(onPrev).toHaveBeenCalledTimes(1);
  });

  it("onNext 클릭 시 콜백 호출", () => {
    const onNext = vi.fn();
    render(<Stepper onNext={onNext} />);
    fireEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("disabled 버튼 클릭 시 콜백 미호출", () => {
    const onPrev = vi.fn();
    const onNext = vi.fn();
    render(
      <Stepper prevDisabled nextDisabled onPrev={onPrev} onNext={onNext} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "이전" }));
    fireEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(onPrev).not.toHaveBeenCalled();
    expect(onNext).not.toHaveBeenCalled();
  });

  it("버튼 2개 렌더링 (SVG 아이콘 포함)", () => {
    const { container } = render(<Stepper />);
    expect(container.querySelectorAll("button").length).toBe(2);
    expect(container.querySelectorAll("svg").length).toBe(2);
  });
});
