import type { CSSProperties } from "react";

// ─── 타입 ──────────────────────────────────────────────

export interface FooterMenuItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface FooterPolicyLink {
  label: string;
  href?: string;
  /** 굵게 표시 여부 */
  bold?: boolean;
  /** 좌측 구분선(|) 표시 여부 */
  hasSeparator?: boolean;
  onClick?: () => void;
}

export interface FooterInfoItem {
  text: string;
  /** 텍스트 일부를 bold 처리할 때 사용 (앞부분) */
  boldPrefix?: string;
  /** 좌측 구분선(|) 표시 여부 */
  hasSeparator?: boolean;
  href?: string;
}

export interface FooterProps {
  menuItems?: FooterMenuItem[];
  policyLinks?: FooterPolicyLink[];
  /** 회사 정보 행 목록 (각 행은 InfoItem 배열) */
  infoItems?: FooterInfoItem[];
  style?: CSSProperties;
}

// ─── 기본값 ─────────────────────────────────────────────

const DEFAULT_MENU_ITEMS: FooterMenuItem[] = [
  { label: "멜론 스튜디오" },
  { label: "Windows 플레이어" },
  { label: "Mac 플레이어" },
  { label: "iPad" },
  { label: "고객센터" },
];

const DEFAULT_POLICY_LINKS: FooterPolicyLink[] = [
  { label: "이용약관", bold: true },
  { label: "위치기반서비스 이용약관", bold: true },
  { label: "개인정보처리방침", bold: true },
  { label: "청소년보호정책", bold: true },
  { label: "제휴/프로모션문의", bold: false },
  { label: "이메일주소무단수집거부", bold: true },
  { label: "파트너센터", bold: false, hasSeparator: true },
];

const DEFAULT_INFO_ITEMS: FooterInfoItem[] = [
  { text: "문의전화 : 1566-7727 (평일 09:00-18:00, 유료)" },
  {
    text: "경기도 성남시 분당구 판교역로 235, 에이치스퀘어 N동 8, 9, 10층",
    boldPrefix: "(주)카카오엔터테인먼트",
  },
  { text: "이메일 : melon_info@kakaoent.com", hasSeparator: true },
  { text: "공동대표이사 : 고정희, 장윤중", hasSeparator: true },
  { text: "호스팅서비스사업자 : (주)카카오엔터테인먼트", hasSeparator: true },
  { text: "사업자등록번호 : 220-88-02594", hasSeparator: true },
  { text: "© Kakao Entertainment Corp.", hasSeparator: true },
  { text: "통신판매업신고번호 : 2018-성남분당B-0004", hasSeparator: true },
  { text: "사업자정보확인", href: "#" },
];

// ─── 스타일 상수 ────────────────────────────────────────

const containerStyle: CSSProperties = {
  width: "100%",
  backgroundColor: "var(--color-surface-white)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingBottom: "var(--spacing-3xl)",
};

const innerStyle: CSSProperties = {
  width: "100%",
  maxWidth: "1048px",
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-md)",
  paddingLeft: "var(--spacing-md)",
  paddingRight: "var(--spacing-md)",
};

const menuRowStyle: CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "var(--spacing-xs)",
};

const menuItemStyle: CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--font-size-15)",
  fontWeight: "var(--font-weight-semibold)" as CSSProperties["fontWeight"],
  lineHeight: "var(--spacing-lg)",
  color: "var(--color-grey-500)",
  background: "none",
  border: "none",
  padding: "var(--spacing-xs) 6px",
  cursor: "pointer",
  textDecoration: "none",
  whiteSpace: "nowrap",
};

const policyRowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "var(--spacing-xs)",
  paddingTop: "var(--spacing-xs)",
};

const separatorStyle: CSSProperties = {
  width: "1px",
  height: "10px",
  backgroundColor: "var(--color-grey-300)",
  flexShrink: 0,
};

const infoRowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
};

const infoTextStyle: CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--font-size-12)",
  fontWeight: "var(--font-weight-regular)" as CSSProperties["fontWeight"],
  lineHeight: "var(--line-height-18)",
  color: "var(--color-grey-500)",
  whiteSpace: "nowrap",
};

// ─── Footer 컴포넌트 ─────────────────────────────────────

export function Footer({
  menuItems = DEFAULT_MENU_ITEMS,
  policyLinks = DEFAULT_POLICY_LINKS,
  infoItems = DEFAULT_INFO_ITEMS,
  style,
}: FooterProps) {
  return (
    <footer style={{ ...containerStyle, ...style }}>
      <div style={innerStyle}>
        {/* 상단 메뉴 */}
        <nav aria-label="풋터 메뉴" style={menuRowStyle}>
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href ?? "#"}
              onClick={item.onClick}
              style={menuItemStyle}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 약관 링크 */}
        <nav aria-label="법적 고지" style={policyRowStyle}>
          {policyLinks.map((link) => (
            <span
              key={link.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--spacing-xs)",
              }}
            >
              {link.hasSeparator && (
                <span aria-hidden="true" style={separatorStyle} />
              )}
              <a
                href={link.href ?? "#"}
                onClick={link.onClick}
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "var(--font-size-12)",
                  fontWeight: link.bold
                    ? ("var(--font-weight-bold)" as CSSProperties["fontWeight"])
                    : ("var(--font-weight-regular)" as CSSProperties["fontWeight"]),
                  lineHeight: "var(--spacing-md)",
                  color: "var(--color-grey-700)",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {link.label}
              </a>
            </span>
          ))}
        </nav>

        {/* 회사 정보 */}
        <address style={{ ...infoRowStyle, fontStyle: "normal" }}>
          {infoItems.map((item, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center" }}>
              {item.hasSeparator && (
                <span
                  aria-hidden="true"
                  style={{
                    ...separatorStyle,
                    marginLeft: "var(--spacing-xs)",
                    marginRight: "var(--spacing-xs)",
                  }}
                />
              )}
              {item.boldPrefix ? (
                <span style={infoTextStyle}>
                  <strong
                    style={{
                      ...infoTextStyle,
                      fontWeight:
                        "var(--font-weight-bold)" as CSSProperties["fontWeight"],
                    }}
                  >
                    {item.boldPrefix}
                  </strong>
                  {"  "}
                  {item.text}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  style={{
                    ...infoTextStyle,
                    color: "var(--color-grey-500)",
                    textDecoration: "none",
                  }}
                >
                  {item.text}
                </a>
              ) : (
                <span style={infoTextStyle}>{item.text}</span>
              )}
            </span>
          ))}
        </address>
      </div>
    </footer>
  );
}
