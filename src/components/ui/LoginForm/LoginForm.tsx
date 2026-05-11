import { useState, type FormEvent, type CSSProperties } from "react";
import { Button } from "../Button/Button";

// ─── 타입 ──────────────────────────────────────────────

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginFormProps {
  /** 폼 제출 핸들러 */
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
  /** 제출 중 로딩 상태 */
  isLoading?: boolean;
  /** 서버 에러 메시지 */
  error?: string;
  /** 이메일 초기값 */
  defaultEmail?: string;
}

// ─── 공통 필드 스타일 ───────────────────────────────────

function getInputStyle(
  isFocused: boolean,
  hasValue: boolean,
  isDisabled: boolean,
): CSSProperties {
  let borderColor = "var(--color-border-default)";
  if (isDisabled) borderColor = "var(--color-border-disabled)";
  else if (isFocused) borderColor = "var(--color-border-focused)";
  else if (hasValue) borderColor = "var(--color-border-accent)";

  return {
    display: "block",
    width: "100%",
    height: "48px",
    paddingLeft: "var(--spacing-md)",
    paddingRight: "var(--spacing-md)",
    fontFamily: "var(--font-family)",
    fontSize: "var(--font-size-15)",
    fontWeight: "var(--font-weight-regular)",
    color: isDisabled
      ? "var(--color-text-disabled)"
      : "var(--color-text-primary-black)",
    backgroundColor: isDisabled
      ? "var(--color-surface-light-grey)"
      : "var(--color-surface-white)",
    border: `1px solid ${borderColor}`,
    borderRadius: "var(--radius-sm)",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.15s ease, background-color 0.15s ease",
    cursor: isDisabled ? "not-allowed" : "text",
  };
}

// ─── 내부: 텍스트 입력 필드 ────────────────────────────

interface FieldProps {
  id: string;
  label: string;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  autoComplete?: string;
  placeholder?: string;
  rightSlot?: React.ReactNode;
}

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  disabled = false,
  autoComplete,
  placeholder,
  rightSlot,
}: FieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;

  const wrapperStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    alignItems: "center",
  };

  const inputStyle: CSSProperties = {
    ...getInputStyle(isFocused, hasValue, disabled),
    paddingRight: rightSlot ? "48px" : "var(--spacing-md)",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xs)",
      }}
    >
      <label
        htmlFor={id}
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-semibold)",
          color: disabled
            ? "var(--color-text-disabled)"
            : "var(--color-text-primary-black)",
          lineHeight: "var(--line-height-16)",
        }}
      >
        {label}
      </label>
      <div style={wrapperStyle}>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          autoComplete={autoComplete}
          placeholder={placeholder}
          style={inputStyle}
          aria-label={label}
        />
        {rightSlot && (
          <div
            style={{
              position: "absolute",
              right: "var(--spacing-md)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-icon-grey)",
            }}
          >
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 눈 아이콘 (비밀번호 토글) ─────────────────────────

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {visible ? (
        <>
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <>
          <path
            d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M1 1l22 22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

// ─── LoginForm ──────────────────────────────────────────

export function LoginForm({
  onSubmit,
  isLoading = false,
  error,
  defaultEmail = "",
}: LoginFormProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isDisabled = isLoading;
  const canSubmit =
    email.trim().length > 0 && password.length > 0 && !isLoading;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    await onSubmit?.({ email: email.trim(), password });
  };

  const passwordToggleButton = (
    <button
      type="button"
      aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
      onClick={() => setShowPassword((prev) => !prev)}
      disabled={isDisabled}
      style={{
        background: "transparent",
        border: "none",
        padding: 0,
        cursor: isDisabled ? "not-allowed" : "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--color-icon-grey)",
        lineHeight: 0,
      }}
    >
      <EyeIcon visible={showPassword} />
    </button>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: "400px",
        backgroundColor: "var(--color-surface-white)",
        borderRadius: "var(--radius-sm)",
        padding: "var(--spacing-2xl)",
        boxSizing: "border-box",
      }}
    >
      {/* 헤더 */}
      <div
        style={{
          marginBottom: "var(--spacing-2xl)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "var(--font-size-17)",
            fontWeight: "var(--font-weight-bold)",
            color: "var(--color-text-primary-black)",
            lineHeight: "var(--line-height-18)",
            margin: 0,
          }}
        >
          로그인
        </h1>
      </div>

      {/* 폼 */}
      <form
        onSubmit={handleSubmit}
        noValidate
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-lg)",
        }}
      >
        {/* 이메일 필드 */}
        <Field
          id="login-email"
          label="이메일"
          type="email"
          value={email}
          onChange={setEmail}
          disabled={isDisabled}
          autoComplete="email"
          placeholder="이메일을 입력하세요"
        />

        {/* 비밀번호 필드 */}
        <Field
          id="login-password"
          label="비밀번호"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={setPassword}
          disabled={isDisabled}
          autoComplete="current-password"
          placeholder="비밀번호를 입력하세요"
          rightSlot={passwordToggleButton}
        />

        {/* 에러 메시지 */}
        {error && (
          <p
            role="alert"
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-13)",
              fontWeight: "var(--font-weight-regular)",
              color: "var(--color-text-error)",
              lineHeight: "var(--line-height-16)",
              margin: 0,
            }}
          >
            {error}
          </p>
        )}

        {/* 제출 버튼 */}
        <div style={{ marginTop: "var(--spacing-xs)" }}>
          <Button
            variant="filled"
            size="lg"
            disabled={!canSubmit}
            style={{ width: "100%", borderRadius: "var(--radius-sm)" }}
          >
            {isLoading ? "로그인 중..." : "로그인"}
          </Button>
        </div>
      </form>
    </div>
  );
}
