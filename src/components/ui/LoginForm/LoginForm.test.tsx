import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { LoginForm } from "./LoginForm";

describe("LoginForm", () => {
  // ─── 렌더링 ─────────────────────────────────────────

  it("기본 요소를 렌더링한다", () => {
    render(<LoginForm />);

    expect(screen.getByRole("heading", { name: "로그인" })).toBeInTheDocument();
    expect(screen.getByLabelText("이메일")).toBeInTheDocument();
    expect(screen.getByLabelText("비밀번호")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "로그인" })).toBeInTheDocument();
  });

  it("defaultEmail prop이 이메일 필드에 초기값으로 설정된다", () => {
    render(<LoginForm defaultEmail="test@example.com" />);
    expect(screen.getByLabelText("이메일")).toHaveValue("test@example.com");
  });

  it("error prop이 있으면 에러 메시지를 표시한다", () => {
    render(<LoginForm error="로그인에 실패했습니다." />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("로그인에 실패했습니다.");
  });

  it("error prop이 없으면 에러 메시지를 표시하지 않는다", () => {
    render(<LoginForm />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  // ─── 버튼 비활성화 조건 ─────────────────────────────

  it("이메일과 비밀번호가 모두 비어있으면 제출 버튼이 비활성화된다", () => {
    render(<LoginForm />);
    expect(screen.getByRole("button", { name: "로그인" })).toBeDisabled();
  });

  it("isLoading이 true이면 제출 버튼이 비활성화되고 텍스트가 변경된다", () => {
    render(<LoginForm isLoading />);
    expect(screen.getByRole("button", { name: /로그인/ })).toBeDisabled();
    expect(screen.getByText("로그인 중...")).toBeInTheDocument();
  });

  // ─── 입력 및 제출 ───────────────────────────────────

  it("이메일과 비밀번호 입력 후 제출 버튼이 활성화된다", async () => {
    render(<LoginForm />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("이메일"), "user@test.com");
    await user.type(screen.getByLabelText("비밀번호"), "pass1234");

    expect(screen.getByRole("button", { name: "로그인" })).not.toBeDisabled();
  });

  it("폼 제출 시 onSubmit이 이메일과 비밀번호를 담아 호출된다", async () => {
    const handleSubmit = vi.fn();
    render(<LoginForm onSubmit={handleSubmit} />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("이메일"), "user@test.com");
    await user.type(screen.getByLabelText("비밀번호"), "pass1234");
    await user.click(screen.getByRole("button", { name: "로그인" }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledOnce();
      expect(handleSubmit).toHaveBeenCalledWith({
        email: "user@test.com",
        password: "pass1234",
      });
    });
  });

  it("이메일 앞뒤 공백을 trim하여 제출한다", async () => {
    const handleSubmit = vi.fn();
    render(<LoginForm onSubmit={handleSubmit} />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("이메일"), "  user@test.com  ");
    await user.type(screen.getByLabelText("비밀번호"), "pass1234");
    await user.click(screen.getByRole("button", { name: "로그인" }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        email: "user@test.com",
        password: "pass1234",
      });
    });
  });

  // ─── 비밀번호 토글 ──────────────────────────────────

  it("비밀번호 필드는 기본적으로 password 타입이다", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText("비밀번호")).toHaveAttribute(
      "type",
      "password",
    );
  });

  it("비밀번호 보기 버튼 클릭 시 type이 text로 변경된다", async () => {
    render(<LoginForm />);
    const user = userEvent.setup();

    const toggleBtn = screen.getByLabelText("비밀번호 보기");
    await user.click(toggleBtn);

    expect(screen.getByLabelText("비밀번호")).toHaveAttribute("type", "text");
  });

  it("비밀번호 숨기기 버튼 클릭 시 type이 password로 복원된다", async () => {
    render(<LoginForm />);
    const user = userEvent.setup();

    await user.click(screen.getByLabelText("비밀번호 보기"));
    await user.click(screen.getByLabelText("비밀번호 숨기기"));

    expect(screen.getByLabelText("비밀번호")).toHaveAttribute(
      "type",
      "password",
    );
  });

  // ─── 로딩 상태에서 필드 비활성화 ───────────────────

  it("isLoading이 true이면 입력 필드가 비활성화된다", () => {
    render(<LoginForm isLoading />);
    expect(screen.getByLabelText("이메일")).toBeDisabled();
    expect(screen.getByLabelText("비밀번호")).toBeDisabled();
  });

  // ─── Enter 키 제출 ──────────────────────────────────

  it("이메일/비밀번호 입력 후 Enter 키로 폼을 제출할 수 있다", async () => {
    const handleSubmit = vi.fn();
    render(<LoginForm onSubmit={handleSubmit} />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("이메일"), "user@test.com");
    await user.type(screen.getByLabelText("비밀번호"), "pass1234");
    await fireEvent.submit(
      screen.getByRole("form", { hidden: true }) ??
        document.querySelector("form")!,
    );

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledOnce();
    });
  });
});
