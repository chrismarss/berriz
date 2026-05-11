import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  // ─── 렌더링 ────────────────────────────────────────────

  it("기본 렌더링: searchbox 역할의 input이 존재한다", () => {
    render(<SearchBar />);
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
  });

  it("placeholder가 렌더링된다", () => {
    render(<SearchBar placeholder="검색어 입력" />);
    expect(screen.getByPlaceholderText("검색어 입력")).toBeInTheDocument();
  });

  it("disabled 상태에서 input이 비활성화된다", () => {
    render(<SearchBar disabled />);
    expect(screen.getByRole("searchbox")).toBeDisabled();
  });

  it("readOnly 상태에서 input이 읽기 전용이 된다", () => {
    render(<SearchBar readOnly value="읽기 전용" />);
    expect(screen.getByRole("searchbox")).toHaveAttribute("readonly");
  });

  // ─── 비제어 모드 ────────────────────────────────────────

  it("비제어 모드: 타이핑 시 value가 반영된다", async () => {
    const user = userEvent.setup();
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "베리즈");
    expect(input).toHaveValue("베리즈");
  });

  it("비제어 모드: 초기화 버튼 클릭 시 value가 비워진다", async () => {
    const user = userEvent.setup();
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "삭제할 텍스트");
    const clearBtn = screen.getByLabelText("입력값 초기화");
    await user.click(clearBtn);

    expect(input).toHaveValue("");
  });

  // ─── 제어 모드 ──────────────────────────────────────────

  it("제어 모드: value prop이 input에 반영된다", () => {
    render(<SearchBar value="제어값" onChange={() => {}} />);
    expect(screen.getByRole("searchbox")).toHaveValue("제어값");
  });

  it("제어 모드: onChange가 새 값과 함께 호출된다", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "a");
    expect(handleChange).toHaveBeenCalledWith("a");
  });

  // ─── 이벤트 ─────────────────────────────────────────────

  it("Enter 키 입력 시 onSearch가 현재 값과 함께 호출된다", async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();
    render(<SearchBar onSearch={handleSearch} />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "검색어");
    await user.keyboard("{Enter}");

    expect(handleSearch).toHaveBeenCalledWith("검색어");
  });

  it("Escape 키 입력 시 onClear가 호출된다", async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();
    render(<SearchBar onClear={handleClear} />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "지울 텍스트");
    await user.keyboard("{Escape}");

    expect(handleClear).toHaveBeenCalled();
  });

  it("초기화 버튼 클릭 시 onClear가 호출된다", async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();
    render(<SearchBar onClear={handleClear} />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "지울 텍스트");
    const clearBtn = screen.getByLabelText("입력값 초기화");
    await user.click(clearBtn);

    expect(handleClear).toHaveBeenCalled();
  });

  it("초기화 후 input에 포커스가 돌아온다", async () => {
    const user = userEvent.setup();
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "텍스트");
    const clearBtn = screen.getByLabelText("입력값 초기화");
    await user.click(clearBtn);

    expect(input).toHaveFocus();
  });

  // ─── 초기화 버튼 가시성 ──────────────────────────────────

  it("입력값이 없으면 초기화 버튼이 보이지 않는다", () => {
    render(<SearchBar />);
    expect(screen.queryByLabelText("입력값 초기화")).not.toBeInTheDocument();
  });

  it("입력값이 있으면 초기화 버튼이 보인다", async () => {
    const user = userEvent.setup();
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "a");
    expect(screen.getByLabelText("입력값 초기화")).toBeInTheDocument();
  });

  it("disabled 상태에서는 값이 있어도 초기화 버튼이 보이지 않는다", () => {
    render(<SearchBar disabled value="값" onChange={() => {}} />);
    expect(screen.queryByLabelText("입력값 초기화")).not.toBeInTheDocument();
  });

  it("readOnly 상태에서는 값이 있어도 초기화 버튼이 보이지 않는다", () => {
    render(<SearchBar readOnly value="값" onChange={() => {}} />);
    expect(screen.queryByLabelText("입력값 초기화")).not.toBeInTheDocument();
  });

  // ─── 접근성 ─────────────────────────────────────────────

  it("aria-label prop이 input에 적용된다", () => {
    render(<SearchBar aria-label="상품 검색" />);
    expect(screen.getByLabelText("상품 검색")).toBeInTheDocument();
  });

  it("disabled 상태에서 검색 버튼이 비활성화된다", () => {
    render(<SearchBar disabled />);
    expect(screen.getByLabelText("검색 실행")).toBeDisabled();
  });

  // ─── 검색 버튼 ──────────────────────────────────────────

  it("검색 버튼 클릭 시 onSearch가 호출된다", async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();
    render(<SearchBar onSearch={handleSearch} />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "클릭 검색");
    // 검색 버튼은 tabIndex=-1이므로 직접 클릭
    fireEvent.click(screen.getByLabelText("검색 실행"));

    expect(handleSearch).toHaveBeenCalledWith("클릭 검색");
  });
});
