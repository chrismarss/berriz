// url=https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/%ED%81%B4%EB%A1%9C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B5%90%EC%95%88_%ED%81%AC%EB%A6%AC%EC%8A%A4?node-id=10-589
// source=src/components/ui/SearchBar/SearchBar.tsx
// component=SearchBar
import figma from "figma";
const instance = figma.selectedInstance;

// state VARIANT: default | complete — value prop으로 시각 상태 재현
const value = instance.getEnum("state", {
  default: "",
  complete: "검색어",
});

// placeholder 텍스트 레이어
const placeholderNode = instance.findText("지금 듣고 싶은 음악이 검색해주세요");
const placeholder =
  placeholderNode && placeholderNode.type === "TEXT"
    ? placeholderNode.textContent
    : "";

export default {
  example: figma.code`<SearchBar placeholder="${placeholder}" value="${value}" />`,
  imports: ['import { SearchBar } from "@/components/ui/SearchBar"'],
  id: "search-bar",
  metadata: { nestable: true },
};
