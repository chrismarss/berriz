import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Footer } from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-893";

// ─── Meta ────────────────────────────────────────────────

const meta = {
  title: "UI/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "서비스 풋터 컴포넌트. 상단 메뉴, 약관 링크, 회사 정보를 포함합니다.",
      },
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Stories ────────────────────────────────────────────

export const Default: Story = {
  name: "기본 (멜론 서비스)",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const footer = canvas.getByRole("contentinfo");
    await expect(footer).toBeInTheDocument();

    const footerMenu = canvas.getByRole("navigation", { name: "풋터 메뉴" });
    await expect(footerMenu).toBeInTheDocument();

    const policyNav = canvas.getByRole("navigation", { name: "법적 고지" });
    await expect(policyNav).toBeInTheDocument();

    await expect(canvas.getByText("개인정보처리방침")).toBeInTheDocument();
    await expect(canvas.getByText("멜론 스튜디오")).toBeInTheDocument();
  },
};

export const CustomMenu: Story = {
  name: "커스텀 메뉴",
  args: {
    menuItems: [
      { label: "공지사항", href: "#" },
      { label: "이벤트", href: "#" },
      { label: "고객센터", href: "#" },
    ],
  },
};

export const CustomPolicyLinks: Story = {
  name: "커스텀 약관 링크",
  args: {
    policyLinks: [
      { label: "이용약관", bold: true },
      { label: "개인정보처리방침", bold: true },
      { label: "고객센터", bold: false, hasSeparator: true },
    ],
  },
};

export const MinimalInfo: Story = {
  name: "최소 정보",
  args: {
    menuItems: [{ label: "고객센터", href: "#" }],
    policyLinks: [
      { label: "이용약관", bold: true },
      { label: "개인정보처리방침", bold: true },
    ],
    infoItems: [{ text: "© 2024 My Service Corp." }],
  },
};
