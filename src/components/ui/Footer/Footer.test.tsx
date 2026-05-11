import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("footer 요소가 렌더링된다", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("풋터 메뉴 nav가 렌더링된다", () => {
    render(<Footer />);
    expect(
      screen.getByRole("navigation", { name: "풋터 메뉴" }),
    ).toBeInTheDocument();
  });

  it("법적 고지 nav가 렌더링된다", () => {
    render(<Footer />);
    expect(
      screen.getByRole("navigation", { name: "법적 고지" }),
    ).toBeInTheDocument();
  });

  it("기본 메뉴 아이템이 렌더링된다", () => {
    render(<Footer />);
    expect(screen.getByText("멜론 스튜디오")).toBeInTheDocument();
    expect(screen.getByText("Windows 플레이어")).toBeInTheDocument();
    expect(screen.getByText("고객센터")).toBeInTheDocument();
  });

  it("기본 약관 링크가 렌더링된다", () => {
    render(<Footer />);
    expect(screen.getByText("이용약관")).toBeInTheDocument();
    expect(screen.getByText("개인정보처리방침")).toBeInTheDocument();
    expect(screen.getByText("청소년보호정책")).toBeInTheDocument();
  });

  it("커스텀 menuItems가 렌더링된다", () => {
    render(
      <Footer
        menuItems={[
          { label: "공지사항", href: "#" },
          { label: "이벤트", href: "#" },
        ]}
      />,
    );
    expect(screen.getByText("공지사항")).toBeInTheDocument();
    expect(screen.getByText("이벤트")).toBeInTheDocument();
    expect(screen.queryByText("멜론 스튜디오")).not.toBeInTheDocument();
  });

  it("커스텀 policyLinks가 렌더링된다", () => {
    render(
      <Footer
        menuItems={[]}
        policyLinks={[{ label: "이용약관", bold: true }, { label: "고객센터" }]}
      />,
    );
    expect(screen.getByText("이용약관")).toBeInTheDocument();
    expect(screen.getByText("고객센터")).toBeInTheDocument();
    expect(screen.queryByText("개인정보처리방침")).not.toBeInTheDocument();
  });

  it("회사 정보가 렌더링된다", () => {
    render(<Footer />);
    expect(screen.getByText("© Kakao Entertainment Corp.")).toBeInTheDocument();
  });
});
