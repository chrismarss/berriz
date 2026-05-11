# 디자인 토큰 매핑 테이블

> Figma 파일: [클로드 디자인 교안](https://www.figma.com/design/qcBb9ykxW1VnRF5Of6Unk1/)  
> 추출 방법: `get_variable_defs` (node-id: 10:985)  
> 변수명 규칙: Figma `/` → CSS `-`, 대문자 → 소문자  
> Claude Code가 Figma 구현 시 이 문서를 참조합니다.

## Claude용 사용 규칙

1. Figma에서 hex 색상을 받으면 **아래 매핑 테이블**에서 찾아 `var(--color-*)` 사용
2. Primitive hex 값이 오면 → 해당 Primitive 변수 사용
3. 스페이싱 숫자가 오면 → `var(--spacing-*)` 매핑
4. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그

---

## 색상 — Primitives (팔레트)

### Primary (브랜드 그린)

| Figma 변수명 | CSS Property          | 값        |
| ------------ | --------------------- | --------- |
| Primary/50   | `--color-primary-50`  | `#e5fdf2` |
| Primary/100  | `--color-primary-100` | `#ccfae5` |
| Primary/200  | `--color-primary-200` | `#99f2ba` |
| Primary/300  | `--color-primary-300` | `#66e690` |
| Primary/400  | `--color-primary-400` | `#33d966` |
| Primary/500  | `--color-primary-500` | `#00cd3c` |
| Primary/600  | `--color-primary-600` | `#009930` |
| Primary/700  | `--color-primary-700` | `#007a26` |
| Primary/800  | `--color-primary-800` | `#005c1c` |
| Primary/900  | `--color-primary-900` | `#003d12` |

### Grey

| Figma 변수명 | CSS Property       | 값        |
| ------------ | ------------------ | --------- |
| Grey/50      | `--color-grey-50`  | `#f9f9f9` |
| Grey/100     | `--color-grey-100` | `#f2f2f2` |
| Grey/200     | `--color-grey-200` | `#dddddd` |
| Grey/300     | `--color-grey-300` | `#bbbbbb` |
| Grey/400     | `--color-grey-400` | `#999999` |
| Grey/500     | `--color-grey-500` | `#888888` |
| Grey/600     | `--color-grey-600` | `#666666` |
| Grey/700     | `--color-grey-700` | `#505050` |
| Grey/800     | `--color-grey-800` | `#333333` |
| Grey/900     | `--color-grey-900` | `#1a1a1a` |

### Red

| Figma 변수명 | CSS Property      | 값        |
| ------------ | ----------------- | --------- |
| Red/50       | `--color-red-50`  | `#fff5f5` |
| Red/100      | `--color-red-100` | `#ffeaeb` |
| Red/200      | `--color-red-200` | `#ffd5d6` |
| Red/300      | `--color-red-300` | `#ffbfc1` |
| Red/400      | `--color-red-400` | `#ffa8ab` |
| Red/500      | `--color-red-500` | `#ff9295` |
| Red/600      | `--color-red-600` | `#d94c5e` |
| Red/700      | `--color-red-700` | `#aa2535` |
| Red/800      | `--color-red-800` | `#801020` |
| Red/900      | `--color-red-900` | `#4d0008` |

### Green (세컨더리)

| Figma 변수명 | CSS Property        | 값        |
| ------------ | ------------------- | --------- |
| Green/50     | `--color-green-50`  | `#f3f9e9` |
| Green/100    | `--color-green-100` | `#e2efc7` |
| Green/200    | `--color-green-200` | `#c4e090` |
| Green/300    | `--color-green-300` | `#add464` |
| Green/400    | `--color-green-400` | `#9cca42` |
| Green/500    | `--color-green-500` | `#8ac121` |
| Green/600    | `--color-green-600` | `#6e9a1a` |
| Green/700    | `--color-green-700` | `#537414` |
| Green/800    | `--color-green-800` | `#374d0d` |
| Green/900    | `--color-green-900` | `#1c2707` |

### Blue

| Figma 변수명 | CSS Property       | 값        |
| ------------ | ------------------ | --------- |
| Blue/50      | `--color-blue-50`  | `#e6f7ff` |
| Blue/100     | `--color-blue-100` | `#ccf0ff` |
| Blue/200     | `--color-blue-200` | `#99e6f2` |
| Blue/300     | `--color-blue-300` | `#66c9e8` |
| Blue/400     | `--color-blue-400` | `#33b5e5` |
| Blue/500     | `--color-blue-500` | `#00a1f1` |
| Blue/600     | `--color-blue-600` | `#0078d7` |
| Blue/700     | `--color-blue-700` | `#0058b3` |
| Blue/800     | `--color-blue-800` | `#003a6b` |
| Blue/900     | `--color-blue-900` | `#001a33` |

### Yellow

| Figma 변수명 | CSS Property         | 값        |
| ------------ | -------------------- | --------- |
| Yellow/50    | `--color-yellow-50`  | `#fff7d6` |
| Yellow/100   | `--color-yellow-100` | `#ffe7b8` |
| Yellow/200   | `--color-yellow-200` | `#fde9a8` |
| Yellow/300   | `--color-yellow-300` | `#fbe88b` |
| Yellow/400   | `--color-yellow-400` | `#f7d96b` |
| Yellow/500   | `--color-yellow-500` | `#f2c94c` |
| Yellow/600   | `--color-yellow-600` | `#d97700` |
| Yellow/700   | `--color-yellow-700` | `#a65a00` |
| Yellow/800   | `--color-yellow-800` | `#6b4a00` |
| Yellow/900   | `--color-yellow-900` | `#3a2a00` |

### White (불투명도 단계)

| Figma 변수명     | CSS Property        | 값          |
| ---------------- | ------------------- | ----------- |
| White/White 100% | `--color-white-100` | `#ffffff`   |
| White/White 90%  | `--color-white-90`  | `#ffffffe5` |
| White/White 80%  | `--color-white-80`  | `#ffffffcc` |
| White/White 70%  | `--color-white-70`  | `#ffffffb2` |
| White/White 60%  | `--color-white-60`  | `#ffffff99` |
| White/White 50%  | `--color-white-50`  | `#ffffff80` |
| White/White 40%  | `--color-white-40`  | `#ffffff66` |
| White/White 30%  | `--color-white-30`  | `#ffffff4d` |
| White/White 20%  | `--color-white-20`  | `#ffffff33` |
| White/White 10%  | `--color-white-10`  | `#ffffff1a` |

### Black (불투명도 단계)

| Figma 변수명     | CSS Property        | 값          |
| ---------------- | ------------------- | ----------- |
| Black/Black 100% | `--color-black-100` | `#000000`   |
| Black/Black 90%  | `--color-black-90`  | `#000000e5` |
| Black/Black 80%  | `--color-black-80`  | `#000000cc` |
| Black/Black 70%  | `--color-black-70`  | `#000000b2` |
| Black/Black 60%  | `--color-black-60`  | `#00000099` |
| Black/Black 50%  | `--color-black-50`  | `#00000080` |
| Black/Black 40%  | `--color-black-40`  | `#00000066` |
| Black/Black 30%  | `--color-black-30`  | `#0000004d` |
| Black/Black 20%  | `--color-black-20`  | `#00000033` |
| Black/Black 10%  | `--color-black-10`  | `#0000001a` |

---

## 색상 — Semantics (역할별)

### Surface

| Figma 변수명       | CSS Property                 | Primitive 참조        | 값        |
| ------------------ | ---------------------------- | --------------------- | --------- |
| Surface/white      | `--color-surface-white`      | `--color-white-100`   | `#ffffff` |
| Surface/grey       | `--color-surface-grey`       | `--color-grey-100`    | `#f2f2f2` |
| Surface/light grey | `--color-surface-light-grey` | `--color-grey-50`     | `#f9f9f9` |
| Surface/accent     | `--color-surface-accent`     | `--color-primary-500` | `#00cd3c` |
| Surface/active     | `--color-surface-active`     | `--color-primary-600` | `#009930` |
| Surface/pressed    | `--color-surface-pressed`    | `--color-primary-700` | `#007a26` |
| Surface/secondary  | `--color-surface-secondary`  | `--color-green-500`   | `#8ac121` |
| Surface/black      | `--color-surface-black`      | `--color-black-100`   | `#000000` |

### Text

| Figma 변수명             | CSS Property                       | Primitive 참조        | 값          |
| ------------------------ | ---------------------------------- | --------------------- | ----------- |
| Text/primary-black       | `--color-text-primary-black`       | `--color-black-100`   | `#000000`   |
| Text/primary-white       | `--color-text-primary-white`       | `--color-white-100`   | `#ffffff`   |
| Text/grey                | `--color-text-grey`                | `--color-grey-600`    | `#666666`   |
| Text/secondary-dark-grey | `--color-text-secondary-dark-grey` | `--color-grey-700`    | `#505050`   |
| Text/text-info           | `--color-text-text-info`           | `--color-blue-600`    | `#0078d7`   |
| Text/disabled            | `--color-text-disabled`            | `--color-grey-400`    | `#999999`   |
| Text/accent              | `--color-text-accent`              | `--color-primary-500` | `#00cd3c`   |
| Text/light-grey          | `--color-text-light-grey`          | `--color-grey-300`    | `#bbbbbb`   |
| Text/success             | `--color-text-success`             | `--color-primary-500` | `#00cd3c`   |
| Text/info                | `--color-text-info`                | `--color-blue-500`    | `#00a1f1`   |
| Text/warning             | `--color-text-warning`             | `--color-yellow-500`  | `#f2c94c`   |
| Text/error               | `--color-text-error`               | `--color-red-500`     | `#ff9295`   |
| Text/secondary-white     | `--color-text-secondary-white`     | `--color-white-20`    | `#ffffff33` |
| Text/secondary           | `--color-text-secondary`           | `--color-green-500`   | `#8ac121`   |

### Icon

| Figma 변수명    | CSS Property              | Primitive 참조        | 값        |
| --------------- | ------------------------- | --------------------- | --------- |
| Icon/white      | `--color-icon-white`      | `--color-white-100`   | `#ffffff` |
| Icon/black      | `--color-icon-black`      | `--color-black-100`   | `#000000` |
| Icon/accent     | `--color-icon-accent`     | `--color-primary-500` | `#00cd3c` |
| Icon/grey       | `--color-icon-grey`       | `--color-grey-600`    | `#666666` |
| Icon/light-grey | `--color-icon-light-grey` | `--color-grey-300`    | `#bbbbbb` |
| Icon/success    | `--color-icon-success`    | `--color-primary-500` | `#00cd3c` |
| Icon/info       | `--color-icon-info`       | `--color-blue-500`    | `#00a1f1` |
| Icon/warning    | `--color-icon-warning`    | `--color-yellow-500`  | `#f2c94c` |
| Icon/error      | `--color-icon-error`      | `--color-red-500`     | `#ff9295` |
| Icon/secondary  | `--color-icon-secondary`  | `--color-green-500`   | `#8ac121` |
| Icon/disabled   | `--color-icon-disabled`   | `--color-grey-400`    | `#999999` |

### Border

| Figma 변수명     | CSS Property               | Primitive 참조        | 값        |
| ---------------- | -------------------------- | --------------------- | --------- |
| Border/default   | `--color-border-default`   | `--color-grey-200`    | `#dddddd` |
| Border/divider   | `--color-border-divider`   | `--color-grey-100`    | `#f2f2f2` |
| Border/accent    | `--color-border-accent`    | `--color-primary-500` | `#00cd3c` |
| Border/focused   | `--color-border-focused`   | `--color-primary-800` | `#005c1c` |
| Border/secondary | `--color-border-secondary` | `--color-green-500`   | `#8ac121` |
| Border/grey      | `--color-border-grey`      | `--color-grey-600`    | `#666666` |
| Border/disabled  | `--color-border-disabled`  | `--color-grey-400`    | `#999999` |

---

## 스페이싱

| Figma 변수명        | CSS Property    | 값     |
| ------------------- | --------------- | ------ |
| Spacing/spacing-xxs | `--spacing-xxs` | `4px`  |
| Spacing/spacing-xs  | `--spacing-xs`  | `8px`  |
| Spacing/spacing-sm  | `--spacing-sm`  | `12px` |
| Spacing/spacing-md  | `--spacing-md`  | `16px` |
| Spacing/spacing-lg  | `--spacing-lg`  | `20px` |
| Spacing/spacing-xl  | `--spacing-xl`  | `24px` |
| Spacing/spacing-2xl | `--spacing-2xl` | `32px` |
| Spacing/spacing-3xl | `--spacing-3xl` | `40px` |

---

## Radius

| Figma 변수명       | CSS Property    | 값     |
| ------------------ | --------------- | ------ |
| Radius/radius-none | `--radius-none` | `0px`  |
| Radius/radius-xxs  | `--radius-xxs`  | `2px`  |
| Radius/radius-xs   | `--radius-xs`   | `4px`  |
| Radius/radius-sm   | `--radius-sm`   | `8px`  |
| Radius/radius-lg   | `--radius-lg`   | `16px` |

---

## 타이포그래피

| Figma 변수명       | CSS Property             | 값                         |
| ------------------ | ------------------------ | -------------------------- |
| font family/Font 1 | `--font-family`          | `'Pretendard', sans-serif` |
| font size/10       | `--font-size-10`         | `0.625rem` (10px)          |
| font size/12       | `--font-size-12`         | `0.75rem` (12px)           |
| font size/13       | `--font-size-13`         | `0.8125rem` (13px)         |
| font size/15       | `--font-size-15`         | `0.9375rem` (15px)         |
| font size/17       | `--font-size-17`         | `1.0625rem` (17px)         |
| font weight/400    | `--font-weight-regular`  | `400`                      |
| font weight/600    | `--font-weight-semibold` | `600`                      |
| font weight/700    | `--font-weight-bold`     | `700`                      |
| line height/14     | `--line-height-14`       | `14px`                     |
| line height/16     | `--line-height-16`       | `16px`                     |
| line height/18     | `--line-height-18`       | `18px`                     |
| line height/58     | `--line-height-58`       | `58px`                     |

---

## 섀도우

| Figma 변수명         | CSS Property      | 값                       |
| -------------------- | ----------------- | ------------------------ |
| Shadow/shadow-small  | `--shadow-small`  | `0 2px 4px 0 #0000000d`  |
| Shadow/shadow-medium | `--shadow-medium` | `0 4px 12px 0 #00000014` |
| Shadow/shadow-large  | `--shadow-large`  | `0 8px 24px 0 #0000001f` |

---

## Hex → CSS 변수 빠른 조회

Claude가 Figma hex 값을 받았을 때 CSS 변수를 즉시 찾기 위한 역방향 인덱스입니다.

| Hex 값      | CSS Variable (Semantic 우선)              |
| ----------- | ----------------------------------------- |
| `#00cd3c`   | `--color-primary-500` (accent/success)    |
| `#009930`   | `--color-primary-600` (active)            |
| `#007a26`   | `--color-primary-700` (pressed)           |
| `#005c1c`   | `--color-primary-800` (focused border)    |
| `#003d12`   | `--color-primary-900`                     |
| `#8ac121`   | `--color-green-500` (secondary)           |
| `#000000`   | `--color-black-100`                       |
| `#ffffff`   | `--color-white-100`                       |
| `#1a1a1a`   | `--color-grey-900`                        |
| `#333333`   | `--color-grey-800`                        |
| `#505050`   | `--color-grey-700`                        |
| `#666666`   | `--color-grey-600`                        |
| `#888888`   | `--color-grey-500`                        |
| `#999999`   | `--color-grey-400` (disabled)             |
| `#bbbbbb`   | `--color-grey-300`                        |
| `#dddddd`   | `--color-grey-200` (border-default)       |
| `#f2f2f2`   | `--color-grey-100` (surface-grey)         |
| `#f9f9f9`   | `--color-grey-50` (surface-light-grey)    |
| `#ff9295`   | `--color-red-500` (error)                 |
| `#00a1f1`   | `--color-blue-500` (info)                 |
| `#0078d7`   | `--color-blue-600` (text-info link)       |
| `#f2c94c`   | `--color-yellow-500` (warning)            |
| `#ffffff33` | `--color-white-20` (secondary-white text) |
| `#131927`   | `--color-general-900`                     |
