import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-589",
    },
    layout: "padded",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["lg", "md", "sm"],
      description: "입력 필드 높이: lg=48px / md=44px / sm=40px",
    },
    variant: {
      control: "select",
      options: ["outline", "filled"],
      description: "스타일 variant",
    },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
  args: {
    size: "md",
    variant: "outline",
    placeholder: "검색어를 입력하세요",
    disabled: false,
    readOnly: false,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "360px", width: "100%" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 기본 ────────────────────────────────────────────────

export const Default: Story = {
  name: "Default (md / outline)",
  args: {},
};

// ─── Size variants ───────────────────────────────────────

export const SizeLarge: Story = {
  name: "Size: Large (lg)",
  args: {
    size: "lg",
    placeholder: "검색어를 입력하세요",
  },
};

export const SizeMedium: Story = {
  name: "Size: Medium (md)",
  args: {
    size: "md",
    placeholder: "검색어를 입력하세요",
  },
};

export const SizeSmall: Story = {
  name: "Size: Small (sm)",
  args: {
    size: "sm",
    placeholder: "검색어를 입력하세요",
  },
};

// ─── Variant: Filled ─────────────────────────────────────

export const FilledDefault: Story = {
  name: "Variant: Filled (md)",
  args: {
    variant: "filled",
  },
};

export const FilledLarge: Story = {
  name: "Variant: Filled (lg)",
  args: {
    variant: "filled",
    size: "lg",
  },
};

// ─── 상태: Disabled ──────────────────────────────────────

export const Disabled: Story = {
  name: "State: Disabled",
  args: {
    disabled: true,
    placeholder: "검색 불가",
  },
};

// ─── 상태: With Value (clear 버튼 표시) ──────────────────

export const WithValue: Story = {
  name: "State: With Value",
  render: (args) => {
    const [val, setVal] = useState("카카오엔터테인먼트");
    return (
      <SearchBar
        {...args}
        value={val}
        onChange={setVal}
        onClear={() => setVal("")}
      />
    );
  },
};

// ─── Controlled (인터랙티브) ──────────────────────────────

export const Controlled: Story = {
  name: "Controlled (인터랙티브)",
  render: (args) => {
    const [val, setVal] = useState("");
    const [lastSearch, setLastSearch] = useState<string | null>(null);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-md)",
        }}
      >
        <SearchBar
          {...args}
          value={val}
          onChange={setVal}
          onSearch={(v) => setLastSearch(v)}
          onClear={() => setVal("")}
        />
        {lastSearch !== null && (
          <p
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-13)",
              color: "var(--color-text-grey)",
            }}
          >
            마지막 검색:{" "}
            <strong style={{ color: "var(--color-text-primary-black)" }}>
              {lastSearch || "(없음)"}
            </strong>
          </p>
        )}
      </div>
    );
  },
};

// ─── Play function: 타이핑 → 검색 ────────────────────────

export const InteractionTypingAndSearch: Story = {
  name: "Interaction: 타이핑 후 검색",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");

    // 1. 포커스
    await userEvent.click(input);
    await expect(input).toHaveFocus();

    // 2. 타이핑
    await userEvent.type(input, "베리즈");
    await expect(input).toHaveValue("베리즈");

    // 3. 초기화 버튼 확인
    const clearBtn = canvas.getByLabelText("입력값 초기화");
    await expect(clearBtn).toBeInTheDocument();

    // 4. Enter로 검색
    await userEvent.keyboard("{Enter}");

    // 5. 초기화
    await userEvent.click(clearBtn);
    await expect(input).toHaveValue("");
  },
};

// ─── Play function: 초기화 ───────────────────────────────

export const InteractionClear: Story = {
  name: "Interaction: 입력 후 초기화",
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");

    await userEvent.type(input, "테스트 검색어");
    await expect(input).toHaveValue("테스트 검색어");

    const clearBtn = canvas.getByLabelText("입력값 초기화");
    await userEvent.click(clearBtn);

    await expect(input).toHaveValue("");
    await expect(input).toHaveFocus();
  },
};
