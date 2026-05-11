import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { LoginForm } from "./LoginForm";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-603";

const meta = {
  title: "UI/LoginForm",
  component: LoginForm,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "이메일 + 비밀번호 로그인 폼. `onSubmit`으로 제출 값을 받고, `isLoading`/`error`로 서버 응답 상태를 반영합니다.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: "400px",
          backgroundColor: "var(--color-surface-grey)",
          padding: "var(--spacing-2xl)",
          borderRadius: "var(--radius-sm)",
        }}
      >
        <Story />
      </div>
    ),
  ],
  argTypes: {
    isLoading: { control: "boolean" },
    error: { control: "text" },
    defaultEmail: { control: "text" },
  },
} satisfies Meta<typeof LoginForm>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 기본 ─────────────────────────────────────────────

export const Default: Story = {
  name: "Default (빈 폼)",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "로그인" }),
    ).toBeInTheDocument();
    await expect(canvas.getByLabelText("이메일")).toBeInTheDocument();
    await expect(canvas.getByLabelText("비밀번호")).toBeInTheDocument();
  },
};

// ─── 에러 상태 ─────────────────────────────────────────

export const WithError: Story = {
  name: "State: 에러 메시지",
  args: {
    error: "이메일 또는 비밀번호가 올바르지 않습니다.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toBeInTheDocument();
    await expect(
      canvas.getByText("이메일 또는 비밀번호가 올바르지 않습니다."),
    ).toBeInTheDocument();
  },
};

// ─── 로딩 상태 ─────────────────────────────────────────

export const Loading: Story = {
  name: "State: 로딩 중",
  args: {
    isLoading: true,
    defaultEmail: "user@example.com",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("로그인 중...")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: /로그인/ })).toBeDisabled();
  },
};

// ─── 이메일 초기값 ─────────────────────────────────────

export const Prefilled: Story = {
  name: "State: 이메일 입력됨",
  args: {
    defaultEmail: "chris@example.com",
  },
};

// ─── 인터랙션: 타이핑 후 제출 ─────────────────────────

export const InteractionSubmit: Story = {
  name: "Interaction: 입력 후 제출",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const emailInput = canvas.getByLabelText("이메일");
    const passwordInput = canvas.getByLabelText("비밀번호");

    // 1. 이메일 입력
    await userEvent.click(emailInput);
    await userEvent.type(emailInput, "user@example.com");
    await expect(emailInput).toHaveValue("user@example.com");

    // 2. 비밀번호 입력
    await userEvent.click(passwordInput);
    await userEvent.type(passwordInput, "password123");
    await expect(passwordInput).toHaveValue("password123");

    // 3. 제출 버튼 활성화 확인
    const submitBtn = canvas.getByRole("button", { name: "로그인" });
    await expect(submitBtn).not.toBeDisabled();

    // 4. 제출
    await userEvent.click(submitBtn);
  },
};

// ─── 인터랙션: 비밀번호 토글 ──────────────────────────

export const InteractionPasswordToggle: Story = {
  name: "Interaction: 비밀번호 표시/숨기기",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const passwordInput = canvas.getByLabelText("비밀번호");

    // 초기 상태: password 타입
    await expect(passwordInput).toHaveAttribute("type", "password");

    // 비밀번호 입력
    await userEvent.type(passwordInput, "secret");

    // 토글 버튼 클릭 → text 타입으로 변경
    const toggleBtn = canvas.getByLabelText("비밀번호 보기");
    await userEvent.click(toggleBtn);
    await expect(passwordInput).toHaveAttribute("type", "text");

    // 다시 클릭 → password 타입으로 복원
    const hideBtn = canvas.getByLabelText("비밀번호 숨기기");
    await userEvent.click(hideBtn);
    await expect(passwordInput).toHaveAttribute("type", "password");
  },
};
