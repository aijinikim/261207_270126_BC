---
name: Tesla 대한민국
slug: tesla
category: automotive
last_updated: "2026-12-17"
created_at: "2026-12-17"
lang: ko
colors:
  ## 배포 토큰 (웹사이트 CSS 의 커스텀 프로퍼티. 주석의 hex 가 원문 값이고 oklch 는 환산값)
  blue-30: oklch(0.561 0.188 265)   # #3E6AE1, 배포 토큰 --tds-color-blue-30, 기본 동작 버튼 바탕, --tds-theme-primary 가 가리키는 값
  blue-20: oklch(0.482 0.149 265)   # #3457B1, 배포 토큰 --tds-color-blue-20, 기본 버튼 hover, --tds-theme-primary-highlight
  blue-10: oklch(0.427 0.128 266)   # #2E4994, 배포 토큰 --tds-color-blue-10, 화면에서는 관측되지 않음
  blue-40: oklch(0.576 0.231 265)   # #3368FF, 배포 토큰 --tds-color-blue-40, 어두운 배색의 foreground-primary
  grey-10: oklch(0.217 0.013 264)   # #171A20, 배포 토큰 --tds-color-grey-10, 제목과 내비 글자, 충전 지도 버튼 바탕, 캐러셀 점
  grey-15: oklch(0.252 0.000 0)   # #222222, 배포 토큰 --tds-color-grey-15, 어두운 배색의 컨테이너 면
  grey-20: oklch(0.355 0.010 261)   # #393C41, 배포 토큰 --tds-color-grey-20, 본문 글자, 흰 버튼 글자
  grey-25: oklch(0.387 0.000 0)   # #444444, 배포 토큰 --tds-color-grey-25, 어두운 배색의 약한 경계
  grey-30: oklch(0.482 0.007 265)   # #5C5E62, 배포 토큰 --tds-color-grey-30, 보조 글자, 푸터 링크
  grey-33: oklch(0.545 0.000 0)   # #707070, 배포 토큰 --tds-color-grey-33, --tds-color-status-grey 와 같은 값
  grey-35: oklch(0.647 0.000 0)   # #8E8E8E, 배포 토큰 --tds-color-grey-35, --tds-color--focus 와 같은 값
  grey-40: oklch(0.715 0.003 265)   # #A2A3A5, 배포 토큰 --tds-color-grey-40, 입력 placeholder
  grey-45: oklch(0.792 0.000 0)   # #BBBBBB, 배포 토큰 --tds-color-grey-45, 화면에서는 관측되지 않음
  grey-50: oklch(0.860 0.002 248)   # #D0D1D2, 배포 토큰 --tds-color-grey-50, 경계선, 하단 고정 바 버튼 테두리
  grey-60: oklch(0.915 0.001 197)   # #E2E3E3, 배포 토큰 --tds-color-grey-60, 약한 경계선
  grey-65: oklch(0.949 0.000 0)   # #EEEEEE, 배포 토큰 --tds-color-grey-65, 3차 버튼 hover
  grey-70: oklch(0.967 0.000 0)   # #F4F4F4, 배포 토큰 --tds-color-grey-70, 밝은 회색 면, 하단 고정 바 버튼 바탕
  white: oklch(1.000 0.000 0)   # #FFFFFF, 배포 토큰 --tds-color-white, 페이지 바탕, 이미지 위 글자와 보조 버튼
  black: oklch(0.000 0.000 0)   # #000000, 배포 토큰 --tds-color-black, 어두운 배색의 바탕
  red-10: oklch(0.538 0.155 29)   # #B74134, 배포 토큰 --tds-color-red-10, 오류, --tds-theme-secondary-negative
  red-20: oklch(0.642 0.198 30)   # #ED4E3B, 배포 토큰 --tds-color-red-20, 화면에서는 관측되지 않음
  green: oklch(0.687 0.232 142)   # #12BB00, 배포 토큰 --tds-color-green, 긍정, --tds-theme-secondary-positive
  yellow: oklch(0.808 0.164 77)   # #FBB01B, 배포 토큰 --tds-color-yellow, 경고, --tds-theme-secondary-warning
  status-red: oklch(0.627 0.208 30)   # #EB432F, 배포 토큰 --tds-color-status-red, 상태색
  status-orange: oklch(0.744 0.154 59)   # #F29137, 배포 토큰 --tds-color-status-orange, 상태색
  status-yellow: oklch(0.844 0.172 85)   # #FFC107, 배포 토큰 --tds-color-status-yellow, 상태색
  status-green: oklch(0.658 0.211 144)   # #02B028, 배포 토큰 --tds-color-status-green, 상태색
  status-teal: oklch(0.707 0.124 233)   # #3EADE1, 배포 토큰 --tds-color-status-teal, 상태색
  status-blue: oklch(0.563 0.188 265)   # #3E6BE2, 배포 토큰 --tds-color-status-blue, 상태색, blue-30 과 거의 같지만 다른 값
  status-purple: oklch(0.546 0.231 298)   # #863EE1, 배포 토큰 --tds-color-status-purple, 상태색
  status-magenta: oklch(0.625 0.209 356)   # #E13E8C, 배포 토큰 --tds-color-status-magenta, 상태색
  ## 화면 관측 (대응하는 배포 토큰 이름을 찾지 못한 값)
  web-nav-highlight: oklch(0.000 0.000 0 / 5%)   # rgba(0,0,0,0.05), 관측, 좁은 폭 헤더의 "메뉴" 버튼 바탕
  web-carousel-nav: oklch(1.000 0.000 0 / 75%)   # rgba(255,255,255,0.75), 관측, 캐러셀 좌우 화살표 바탕
  web-cookie-banner: oklch(0.967 0.000 0 / 85%)   # rgba(244,244,244,0.85), 관측, 쿠키 안내 바탕
fonts:
  display: "'Universal Sans Display','Noto Sans KR',-apple-system,Arial,sans-serif"   # 배포 토큰 --tds-font-family-korean-display
  text: "'Universal Sans Text','Noto Sans KR',-apple-system,Arial,sans-serif"   # 배포 토큰 --tds-font-family-korean-text, body 글꼴
  button: "'Universal Sans Text V2','Universal Sans Text','Noto Sans KR',-apple-system,Arial,sans-serif"   # 관측, .tcl-button
typography:
  hero: # 관측, 히어로 h1, 390 폭에서는 heading-narrow 로 바뀜
    fontFamily: "{fonts.display}"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 56px
  heading-wide: # 관측, 1440 폭의 차량 카드, 충전, 에너지 제목
    fontFamily: "{fonts.display}"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 56px
  heading-narrow: # 관측, 642 폭과 390 폭의 같은 제목
    fontFamily: "{fonts.display}"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
  tile-title-wide: # 관측, 1440 폭의 안내 타일 제목
    fontFamily: "{fonts.display}"
    fontSize: 34px
    fontWeight: 500
    lineHeight: 44px
  tile-title-narrow: # 관측, 642 폭의 안내 타일 제목
    fontFamily: "{fonts.display}"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
  subtitle-wide: # 관측, 1440 폭의 부제
    fontFamily: "{fonts.display}"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
  subtitle-narrow: # 관측, 642 폭의 안내 타일 부제
    fontFamily: "{fonts.text}"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 20px
  eyebrow-wide: # 관측, 1440 폭의 차량 카드 분류명
    fontFamily: "{fonts.text}"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 20px
  eyebrow-narrow: # 관측, 642 폭의 차량 카드 분류명
    fontFamily: "{fonts.text}"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  button: # 관측, .tcl-button
    fontFamily: "{fonts.button}"
    fontSize: 14px
    fontWeight: 530
    lineHeight: 16.8px
    letterSpacing: -0.14px
  nav: # 관측, 헤더 내비
    fontFamily: "{fonts.text}"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  menu-item: # 관측, 펼친 메뉴 항목과 쿠키 안내 제목
    fontFamily: "{fonts.text}"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 24px
  body: # 관측, 본문
    fontFamily: "{fonts.text}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  footer-link: # 관측, 푸터 링크
    fontFamily: "{fonts.text}"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 20px
  legal: # 관측, 푸터 사업자 정보
    fontFamily: "{fonts.text}"
    fontSize: 10px
    fontWeight: 400
    lineHeight: 20px
spacing: # 배포 토큰 --tds-size-*
  half: 4px
  1x: 8px
  base-plus: 12px
  2x: 16px
  3x: 24px
  4x: 32px
  5x: 40px
  6x: 48px
  7x: 56px
  8x: 64px
  9x: 72px
  10x: 80px
  11x: 88px
  12x: 96px
  13x: 104px
rounded:
  base: 4px   # 배포 토큰 --tds-border-radius-base, card-base, card-dense, pill 이 모두 4px
  circle: 100%   # 배포 토큰 --tds-border-radius-circle
  media: 8px   # 관측, 이미지 카드, 안내 타일, 지도, 쿠키 안내
elevation:
  small: 0 4px 8px 0 oklch(0.000 0.000 0 / 8%)   # 배포 토큰 --tds-box-shadow--small (#00000014)
  medium: 0 8px 16px 0 oklch(0.000 0.000 0 / 12%)   # 배포 토큰 --tds-box-shadow--medium (#0000001f)
  large: 0 8px 16px 0 oklch(0.000 0.000 0 / 16%)   # 배포 토큰 --tds-box-shadow--large (#00000029)
  large-reverse: 0 -8px 16px 0 oklch(0.000 0.000 0 / 16%)   # 배포 토큰 --tds-box-shadow--large-reverse
  web-sticky-bar: 0 -2px 8px 0 oklch(0.000 0.000 0 / 10%)   # 관측, 하단 고정 바
  web-cookie-banner: 0 8px 8px 0 oklch(0.000 0.000 0 / 16%)   # 관측, 쿠키 안내
  web-carousel-nav: 0 4px 4px 0 oklch(0.000 0.000 0 / 25%)   # 관측, 캐러셀 화살표
components:
  btn-primary:
    backgroundColor: "{colors.blue-30}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    height: 40px
    padding: 4px
  btn-primary-hover:
    backgroundColor: "{colors.blue-20}"
  btn-high-contrast:
    backgroundColor: "{colors.white}"
    textColor: "{colors.grey-20}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    height: 40px
    padding: 4px
  btn-secondary:
    backgroundColor: transparent
    textColor: "{colors.grey-10}"
    rounded: "{rounded.base}"
    height: 40px
  btn-tertiary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.grey-20}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    height: 40px
  btn-map:
    backgroundColor: "{colors.grey-10}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    height: 40px
    padding: 4px 24px
  site-header:
    textColor: "{colors.grey-10}"
    typography: "{typography.nav}"
    height: 56px
  nav-item:
    textColor: "{colors.grey-10}"
    typography: "{typography.nav}"
    rounded: "{rounded.base}"
    height: 32px
    padding: 4px 16px
  menu-panel-item:
    backgroundColor: "{colors.white}"
    textColor: "{colors.grey-10}"
    typography: "{typography.menu-item}"
    rounded: "{rounded.base}"
    height: 56px
    padding: 16px 6px 16px 12px
  hero-carousel:
    textColor: "{colors.white}"
    typography: "{typography.hero}"
  vehicle-card:
    textColor: "{colors.white}"
    typography: "{typography.heading-wide}"
    rounded: "{rounded.media}"
    width: 1024px
    height: 580px
  promo-tile:
    backgroundColor: "{colors.grey-70}"
    textColor: "{colors.grey-10}"
    typography: "{typography.tile-title-wide}"
    rounded: "{rounded.media}"
    height: 220px
  charging-map:
    textColor: "{colors.grey-10}"
    typography: "{typography.heading-wide}"
    rounded: "{rounded.media}"
    height: 550px
  carousel-dots:
    backgroundColor: "{colors.grey-10}"
    size: 12px
  carousel-nav:
    backgroundColor: "{colors.web-carousel-nav}"
    textColor: "{colors.grey-20}"
    rounded: "{rounded.base}"
    size: 40px
  sticky-bar:
    backgroundColor: "{colors.white}"
    height: 60px
    padding: 10px 24px
  sticky-bar-button:
    backgroundColor: "{colors.grey-70}"
    textColor: "{colors.grey-20}"
    rounded: "{rounded.base}"
    width: 236px
    height: 40px
    padding: 4px 24px
  cookie-banner:
    backgroundColor: "{colors.web-cookie-banner}"
    textColor: "{colors.grey-20}"
    rounded: "{rounded.media}"
    padding: 24px
  footer:
    backgroundColor: "{colors.white}"
    textColor: "{colors.grey-30}"
    typography: "{typography.footer-link}"
---

# Tesla 대한민국 — design.md

테슬라 한국 홈은 화면을 가득 채운 차량 사진 위에 짧은 제목과 버튼 두 개만 얹고, 그 밖의 면은 흰색과 밝은 회색으로 비워 두는 사이트다 [src:1].

## Brand & Style

이 문서는 2026-12-17 의 https://www.tesla.com/ko_kr 홈 한 화면을 세 가지 폭(1440, 642, 390px)으로 재서 만들었다 [src:1]. 값은 두 등급으로 가른다.

- **배포 토큰**: 사이트 CSS 에 커스텀 프로퍼티로 선언된 값이다. 접두사는 `--tds-`(기본 디자인 시스템)와 `--tcl-`(페이지 컴포넌트 계층)다 [src:2].
- **관측**: 토큰 선언이 아니라 렌더한 화면에서 잰 값이다 [src:1].

두 등급 모두 테슬라가 공식 가이드로 발표한 값은 아니다. `--tds-` 와 `--tcl-` 의 정식 명칭도 화면과 CSS 에서는 확인되지 않아 접두사 그대로 부른다.

시각 언어는 네 가지로 요약된다.

1. **사진이 주인공이다.** 히어로, 차량 카드, 풀 셀프 드라이빙, 에너지 제품이 모두 사진이나 영상 면이고, 글자는 흰색으로 그 위에 놓인다.
2. **색은 거의 쓰지 않는다.** 화면의 유채색 면은 파랑 하나 `{colors.blue-30}` 이고 주된 동작 버튼에만 쓰인다. 나머지는 `{colors.grey-10}` 에서 `{colors.white}` 까지의 무채색이다.
3. **글자는 크지만 굵지 않다.** 가장 큰 56px 제목도 굵기가 500 이다.
4. **장식을 얹지 않는다.** 카드에 그림자나 테두리가 없고 모서리는 4px 와 8px 두 가지뿐이다.

문구는 짧다. 히어로와 차량 카드는 모델명만 쓰고, 버튼은 "주문하기", "자세히 알아보기" 같은 -기 명사형이며, 부제 한 줄은 "지금 시승 신청하세요." 처럼 해요체다 [src:1].

## Colors

### 역할 배정

테마 토큰 `--tds-theme-*` 는 기본 색을 역할로 묶고, 면의 배색 클래스에 따라 값이 바뀐다 [src:2]. 홈에서 관측한 것은 흰 면과 밝은 회색 면이고, 어두운 배색은 CSS 에 선언된 값만 적는다.

| 역할 (`--tds-theme-`) | 흰 면 | 밝은 회색 면 (`.tds-scrim--light`) | 어두운 배색 (`.tds-colorscheme--dark`) |
| --- | --- | --- | --- |
| background | {colors.white} | {colors.grey-70} | {colors.black} |
| background-container | {colors.grey-70} | {colors.white} | {colors.grey-15} |
| background-container-highlight | {colors.grey-65} | {colors.grey-65} | {colors.grey-20} |
| background-dialog | {colors.white} | {colors.white} | {colors.grey-15} |
| foreground-high-contrast | {colors.grey-10} | {colors.grey-10} | {colors.white} |
| foreground | {colors.grey-20} | {colors.grey-20} | {colors.grey-65} |
| foreground-low-contrast | {colors.grey-30} | {colors.grey-30} | {colors.grey-50} |
| foreground-primary | {colors.blue-30} | {colors.blue-20} | {colors.blue-40} |
| primary | {colors.blue-30} | {colors.blue-30} | {colors.blue-30} |
| primary-highlight | {colors.blue-20} | {colors.blue-20} | {colors.blue-20} |
| border | {colors.grey-50} | {colors.grey-50} | {colors.grey-30} |
| border-low-contrast | {colors.grey-60} | {colors.grey-60} | {colors.grey-25} |

배색은 "면이 바뀌면 안쪽 컨테이너가 반대 톤이 된다"는 규칙이다. 흰 면 위의 상자는 회색이고, 회색 면 위의 상자와 3차 버튼은 흰색이다. 안내 타일의 "시승 신청하기" 버튼이 흰색인 이유다 [src:1][src:2].

### 글자색

- 제목과 내비: `{colors.grey-10}`
- 본문과 흰 버튼 글자: `{colors.grey-20}`
- 부제와 푸터: `{colors.grey-30}`
- 사진 위 글자: `{colors.white}`

### 파랑

`{colors.blue-30}` 은 주된 동작 버튼의 바탕이고 hover 에서 `{colors.blue-20}` 으로 짙어진다 [src:2]. 예외가 하나 있다. 충전 지도의 주 버튼은 같은 primary 클래스를 달고도 `{colors.grey-10}` 으로 칠해진다 [src:1][src:4]. `{colors.blue-10}` 은 선언만 있고 화면에서는 관측되지 않았다.

### 의미색과 상태색

의미색은 부정 `{colors.red-10}`, 긍정 `{colors.green}`, 경고 `{colors.yellow}` 다. `{colors.red-20}` 은 선언만 확인했다. 상태색은 `{colors.status-red}`, `{colors.status-orange}`, `{colors.status-yellow}`, `{colors.status-green}`, `{colors.status-teal}`, `{colors.status-blue}`, `{colors.status-purple}`, `{colors.status-magenta}` 여덟 가지이고, 회색 상태는 `{colors.grey-33}` 과 같다. 연한 바탕용으로 같은 색의 15~20% 투명 값(`--tds-theme-status-*-pastel`)이 따로 선언돼 있다 [src:2]. 홈에서는 의미색과 상태색을 쓰는 자리를 보지 못했다.

입력 placeholder 는 `{colors.grey-40}`, 포커스 색 토큰은 `{colors.grey-35}` 이며, `{colors.grey-45}` 는 선언만 확인했다 [src:2].

### 대비

아래는 두 단색 사이의 WCAG 대비를 계산한 값이다. 사진 위 흰 글자는 사진마다 달라 계산하지 않았다.

| 조합 | 대비 |
| --- | --- |
| 흰 글자 / {colors.blue-30} | 4.82:1 |
| 흰 글자 / {colors.blue-20} | 6.67:1 |
| {colors.grey-20} / {colors.white} | 11.07:1 |
| {colors.grey-30} / {colors.white} | 6.49:1 |
| {colors.grey-30} / {colors.grey-70} | 5.90:1 |

## Typography

글꼴은 제목용 Universal Sans Display 와 본문용 Universal Sans Text 두 벌이다. 라틴 글자와 숫자는 이 글꼴로, 한글은 스택의 다음 순서인 Noto Sans KR 로 이어지게 짜여 있다 [src:2]. `.tcl-button` 만 Universal Sans Text V2 를 앞세우고 굵기 530 을 쓴다 [src:1]. CSS 는 언어별로 뒤따르는 글꼴만 갈아 끼우는 스택을 따로 선언한다(예: 일본어는 AXIS Font Japanese) [src:2].

Universal Sans 의 사용 조건은 확인하지 않았다. 다른 제품에 적용할 때는 테슬라 서버의 글꼴 파일을 불러오지 말고, 사용 허락이 분명한 글꼴로 바꿔 쓴다.

### 크기 토큰

| 이름 (`--tds-font-size-`) | 크기 | 행간 (`--tds-line-height-`) |
| --- | --- | --- |
| 10 | 10px | 18px |
| 20 | 12px | 20px |
| 30 | 14px | 20px |
| 40 | 17px | 24px |
| 50 | 20px | 28px |
| 55 | 23px | 없음 |
| 60 | 24px | 28px |
| 70 | 28px | 36px |
| 75 | 34px | 44px |
| 80 | 40px | 48px |
| 90 | 48px | 56px |
| 100 | 56px | 56px |
| 110 | 64px | 64px |
| 120 | 72px | 72px |
| 130 | 80px | 96px |

행간은 같은 번호끼리 나란히 놓은 것이고 [src:2], 화면이 늘 이 짝을 지키지는 않는다. 17px 글자가 부제에서는 행간 20px, 메뉴에서는 24px 다 [src:1]. 굵기 토큰은 100, 300, 400, 500, 700 이 선언돼 있고 [src:2], 홈의 글자는 400 과 500 에 몰린다 [src:1].

### 쓰임

| 자리 | 1440 폭 | 642 폭 |
| --- | --- | --- |
| 히어로 제목 | `{typography.hero}` 56/56 | `{typography.hero}` 56/56 |
| 차량 카드, 에너지 제목 | `{typography.heading-wide}` 48/56 | `{typography.heading-narrow}` 40/48 |
| 안내 타일 제목 | `{typography.tile-title-wide}` 34/44 | `{typography.tile-title-narrow}` 28/36 |
| 안내 타일 부제 | `{typography.subtitle-wide}` 20/28 | `{typography.subtitle-narrow}` 17/20 |
| 차량 분류명 | `{typography.eyebrow-wide}` 17/20 | `{typography.eyebrow-narrow}` 14/20 |
| 버튼 | `{typography.button}` 14/16.8 | 같음 |
| 본문 | `{typography.body}` 14/20 | 같음 |
| 푸터 링크 | `{typography.footer-link}` 12/20 | 같음 |
| 사업자 정보 | `{typography.legal}` 10/20 | 같음 |

390 폭에서는 히어로 제목도 40/48 로 줄어 차량 카드 제목과 같아진다 [src:1].

## Spacing

8px 를 기본으로 하는 배수 체계다. `{spacing.1x}` 에서 `{spacing.13x}` 까지 8px 씩 늘고, 중간값으로 `{spacing.half}` 과 `{spacing.base-plus}` 이 있다 [src:2].

| 자리 | 값 | 등급 |
| --- | --- | --- |
| 격자 사이 (`--tds-gutter`) | 24px | 배포 토큰 |
| 카드 안쪽 (`--tds-padding--card`) | 24px, 조밀형 16px | 배포 토큰 |
| 콘텐츠 최대 폭 (`--tds-content_container--max_width`) | 1060px | 배포 토큰 |
| 문단 최대 폭 (`--tds-max-paragraph-width`) | 75ch | 배포 토큰 |
| 페이지 좌우 여백 (1440 폭) | 48px | 관측 |
| 카드 사이 (1440 폭) | 24px | 관측 |
| 카드 사이 (390 폭) | 16px | 관측 |
| 나란한 버튼 사이 | 8px | 관측 |

홈의 이미지 면은 1060px 최대 폭을 따르지 않고 좌우 48px 만 남긴 채 화면을 채운다 [src:1].

## Rounded

모서리는 두 단계로 읽힌다. 누르는 요소는 `{rounded.base}`, 사진과 면은 `{rounded.media}` 이다 [src:1]. CSS 의 이름에 주의한다. `--tds-border-radius-pill` 과 `--tds-border-radius-card-base` 는 알약이나 큰 둥글림이 아니라 모두 4px 다 [src:2]. 화면 면의 8px 는 크기 토큰 `--tds-size--1x` 와 값이 같지만 8px 짜리 반경 토큰은 찾지 못했다. `{rounded.circle}` 도 선언돼 있다.

히어로는 화면 끝까지 차므로 모서리가 직각이다 [src:1].

## Elevation & Depth

그림자는 콘텐츠가 아니라 **떠 있는 것**에만 붙는다. 차량 카드, 안내 타일, 지도에는 그림자가 없다 [src:1].

- 관측된 그림자: 하단 고정 바 `{elevation.web-sticky-bar}`, 쿠키 안내 `{elevation.web-cookie-banner}`, 캐러셀 화살표 `{elevation.web-carousel-nav}`
- 선언된 단계: `{elevation.small}`, `{elevation.medium}`, `{elevation.large}`, `{elevation.large-reverse}` [src:2]

쿠키 안내와 캐러셀 화살표는 반투명 바탕에 `blur(4px)` 를 건다 [src:1]. 흐림 토큰은 작게 4px, 크게 8px, 버튼용 16px 다 [src:2].

### 움직임

```text
--tds-animate-transition-duration--short: 500ms
--tds-animate-transition-duration--medium: 600ms
--tds-animate-transition_duration--long: 1500ms
--tds-animate-transition-function--mktg: cubic-bezier(0.165, 0.84, 0.44, 1)
버튼(관측): border-color, background-color, color 0.33s / box-shadow 0.25s
내비(관측): color, background-color 0.33s
```

스크롤해 들어온 사진 면은 흐린 상태에서 또렷해지며 나타난다 [src:1].

## Shapes

형태는 넓은 직사각형과 작은 4px 모서리로 짜인다. 사진 면은 테두리 없이 여백으로만 나뉜다. 테두리가 보이는 곳은 하단 고정 바 버튼의 1px `{colors.grey-50}` 선이다 [src:1]. 선 굵기 토큰은 0.5px, 1px, 2px, 3px 이고 [src:2], 기본 버튼은 투명한 3px 테두리를 품고 있어 테두리 있는 변형으로 바뀌어도 크기가 변하지 않는다 [src:1][src:2].

아이콘은 얇은 선 그림이며 헤더의 도움말, 언어, 계정은 32x32px 칸에 놓인다. 머리 로고는 글자만으로 된 TESLA 워드마크로, 좌우 여백을 포함한 링크 칸이 152x24px 다 [src:1].

## Components

이름은 CSS 클래스나 화면 자리를 따라 이 문서에서 붙였다. 크기는 따로 적지 않으면 1440 폭에서 잰 값이다.

```html
<!-- 사진 위 버튼 한 쌍: 파랑 하나와 흰색 하나, 사이 8px -->
<div class="actions">
  <a class="btn btn-primary" href="#">주문하기</a>
  <a class="btn btn-high-contrast" href="#">자세히 알아보기</a>
</div>
```

```css
/* 이 문서의 값으로 다시 쓴 예시이며 원본 CSS 를 옮긴 것이 아니다 */
.actions { display: flex; gap: 8px; }
.btn {
  box-sizing: border-box; min-height: 40px; min-width: 160px; padding: 4px;
  display: inline-flex; align-items: center; justify-content: center;
  border: 3px solid transparent; border-radius: 4px;
  font-size: 14px; font-weight: 500; text-decoration: none;
  transition: background-color .33s, color .33s, border-color .33s;
}
.btn-primary { background: #3E6AE1; color: #FFFFFF; }
.btn-primary:hover { background: #3457B1; }
.btn-high-contrast { background: #FFFFFF; color: #393C41; }
.btn:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
```

마지막 줄의 포커스 표시는 이 문서의 제안이다. 원본은 outline 을 없애고 안쪽 2px 그림자로 포커스를 표시한다 [src:2].

### btn-primary

주된 동작 버튼이다. 한 묶음에 하나만 두고 왼쪽에 놓는다 [src:1].

```text
background: {colors.blue-30}
text: {colors.white}, {typography.button}
height: 40px, padding: 4px, border: 3px transparent, radius: {rounded.base}
width: 히어로 200px / 차량 카드 160px / 안내 타일 180px
focus: inset 0 0 0 2px
disabled: opacity 0.5, cursor not-allowed
height 변형(배포 토큰): small 28px, medium 32px, large 40px
```

### btn-primary-hover

바탕이 `{colors.blue-20}` 으로 바뀐다 [src:2].

```text
background: {colors.blue-20}
```

### btn-high-contrast

사진 위에서 파랑 버튼과 짝을 이루는 흰 버튼이다. hover 값은 확인하지 못했다 [src:1].

```text
background: {colors.white}
text: {colors.grey-20}, {typography.button}
height: 40px, radius: {rounded.base}
```

### btn-secondary

투명한 바탕에 짙은 테두리를 두른 변형이다. CSS 규칙만 있고 홈에서는 쓰이지 않는다 [src:2].

```text
background: transparent
border: 3px {colors.grey-10}, text: {colors.grey-10}
hover/focus: background {colors.grey-10}, text {colors.white}
```

### btn-tertiary

조용한 동작 버튼이다. 바탕이 `background-container` 를 따르므로 흰 면에서는 회색, 회색 면에서는 흰색이 된다 [src:2]. 홈에서는 회색 안내 타일과 쿠키 안내에서 흰색으로 보인다 [src:1].

```text
background: 회색 면 위 {colors.white} / 흰 면 위 {colors.grey-70}
text: {colors.grey-20}
height: 40px, radius: {rounded.base}
hover: {colors.grey-65}
```

### btn-map

충전 지도 아래의 "충전 네트워크 보기" 버튼이다. 홈에서 파랑이 아닌 유일한 주 버튼이고, 옆의 "자세히 알아보기" 는 흰 바탕이다 [src:1].

```text
background: {colors.grey-10}
text: {colors.white}, 14px / 16.8px / 500
height: 40px, padding: 4px 24px, radius: {rounded.base}
```

### site-header

로고는 왼쪽, 메뉴는 가운데, 아이콘 셋은 오른쪽에 놓인다. 642 폭과 390 폭에서는 메뉴와 아이콘이 "메뉴" 버튼 하나로 접힌다 [src:1].

```text
height: 56px
logo link: 152px x 24px, 안쪽 좌우 16px
icon: 32px x 32px, 사이 4px
```

### nav-item

헤더 메뉴 항목이다. 강조 상태("메뉴" 버튼)는 `{colors.web-nav-highlight}` 바탕을 깐다 [src:1].

```text
text: {colors.grey-10}, {typography.nav}
height: 32px, padding: 4px 16px, radius: {rounded.base}
highlighted: {colors.web-nav-highlight}
```

### menu-panel-item

좁은 폭에서 "메뉴" 를 누르면 화면 전체를 덮는 흰 패널이 열리고, 항목이 세로로 늘어선다. 하위 메뉴가 있는 항목은 오른쪽에 꺾쇠를 둔다 [src:1].

```text
background: {colors.white}
text: {colors.grey-10}, {typography.menu-item}
height: 56px, 항목 사이 16px, padding: 16px 6px 16px 12px
```

### hero-carousel

화면 끝까지 차는 사진 캐러셀이다. 제목과 버튼을 위쪽 가운데에 모아 아래의 차체를 가리지 않는다 [src:1].

```text
height: 660px (1440x900 창) / 650px (642x888 창) / 750px (390x900 창)
title: {typography.hero}, {colors.white}, 가운데 정렬
buttons: 200px x 40px 두 개, 사이 8px
radius: 0
```

### vehicle-card

옆으로 넘기는 차량 카드다. 분류명은 왼쪽 위, 모델명과 버튼은 왼쪽 아래에 두고, 다음 카드가 오른쪽에 살짝 보이게 한다 [src:1]. 에너지 제품도 같은 크기의 카드를 쓴다.

```text
size: 1024px x 580px (1440 폭) / 330px x 520px (390 폭)
gap: 24px (1440 폭) / 16px (390 폭), radius: {rounded.media}
eyebrow: {typography.eyebrow-wide}
title: {typography.heading-wide}, {colors.white}
```

### promo-tile

"Tesla 경험하기", "액세서리" 처럼 사진이 주인공이 아닌 안내를 담는 회색 타일이다. 두 개를 나란히 두고, 글은 왼쪽, 218px 폭 사진은 오른쪽에 붙인다 [src:1].

```text
background: {colors.grey-70}, radius: {rounded.media}
size: 653px x 220px, gap: 24px
title: {typography.tile-title-wide}, {colors.grey-10}
subtitle: {typography.subtitle-wide}, {colors.grey-30}
button: {component.btn-tertiary}, 180px x 40px
```

### charging-map

수퍼차저 지도와 그 아래 설명 줄이다. 글과 버튼이 지도 위가 아니라 아래에 있다 [src:1].

```text
map: 높이 550px, radius {rounded.media}
title: {typography.heading-wide}, {colors.grey-10}
subtitle: {typography.subtitle-wide}, {colors.grey-30}
content: 지도 아래 40px, 왼쪽 들여쓰기 48px
```

### carousel-dots

캐러셀 위치 점이다. 사진 위에서는 흰색, 흰 면 위에서는 `{colors.grey-10}` 이고 선택되지 않은 점은 절반 투명도다 [src:1].

```text
size: 12px, gap: 8px
selected: opacity 1, unselected: opacity 0.5
```

### carousel-nav

1440 폭에서 캐러셀 양옆에 뜨는 화살표다 [src:1].

```text
background: {colors.web-carousel-nav}, backdrop-filter: blur(4px)
icon: {colors.grey-20}
size: 40px x 40px, radius: {rounded.base}
shadow: {elevation.web-carousel-nav}
```

### sticky-bar

화면 아래에 늘 붙어 있는 흰 바다. 시승 예약 버튼 하나만 가운데에 둔다 [src:1].

```text
background: {colors.white}
height: 60px, padding: 10px 24px, position: fixed
shadow: {elevation.web-sticky-bar}
```

### sticky-bar-button

핸들 아이콘과 "시승 일정 예약하기" 글자를 담은 버튼이다. 테두리가 보이는 드문 버튼이다 [src:1].

```text
background: {colors.grey-70}, border: 1px {colors.grey-50}
text: {colors.grey-20}
size: 236px x 40px, padding: 4px 24px, 아이콘과 글자 사이 10px
```

### cookie-banner

하단 고정 바 위에 뜨는 쿠키 안내다. "수락하기" 와 "거절하기" 를 같은 모양의 흰 버튼으로 나란히 둔다 [src:1].

```text
background: {colors.web-cookie-banner}, backdrop-filter: blur(4px)
size: 1100px x 116px, padding: 24px, radius: {rounded.media}
shadow: {elevation.web-cookie-banner}
title: {typography.menu-item}, body: {typography.body}
button: 높이 36px, padding 6px 20px
```

### footer

가운데로 모은 작은 링크 줄과 사업자 정보다. "개인정보처리방침" 만 굵기 900 으로 지정돼 있다 [src:1].

```text
link: {typography.footer-link}, {colors.grey-30}
legal: {typography.legal}, {colors.grey-20}
padding: 0 24px 60px
```

## Do's and Don'ts

이 절은 위 관측에서 끌어낸 적용 지침이며 테슬라가 발표한 규칙이 아니다.

**Do** 한 화면 구간에 제목 하나, 부제 한 줄, 버튼 두 개까지만 둔다.

**Do** 파랑 `{colors.blue-30}` 은 가장 중요한 동작에만 쓴다. 그 옆의 동작은 흰 버튼으로 낮춘다.

**Do** 사진 안에 글자가 놓일 빈 곳을 남긴다. 글자를 읽기 어려우면 사진을 바꾸거나 어둡게 눌러 준다.

**Do** 버튼 바탕은 놓이는 면에 맞춰 바꾼다. 흰 면에서는 회색, 회색 면에서는 흰색이다.

**Don't** 카드에 그림자나 테두리를 두르지 않는다. 구분은 여백과 면 색으로 한다.

**Don't** 제목을 700 이상으로 굵게 쓰지 않는다. 강조는 크기로 한다.

**Don't** `pill` 이라는 토큰 이름을 보고 버튼을 알약 모양으로 만들지 않는다. 값은 4px 다.

**Don't** TESLA 워드마크, 차량 사진, 모델명, Universal Sans 글꼴 파일을 다른 서비스에 그대로 옮기지 않는다. 빌릴 것은 여백, 명암, 위계 같은 구성 원리다.

## Responsive Behavior

CSS 의 주요 분기점은 600px, 900px, 1200px 이고, 1440px 와 1800px 에서 추가로 조정한다 [src:2][src:3].

| 항목 | 1440 폭 | 642 폭 | 390 폭 |
| --- | --- | --- | --- |
| 헤더 | 메뉴 펼침 | "메뉴" 버튼 | "메뉴" 버튼으로 접힘 |
| 히어로 제목 | 56px | 56px | 40px |
| 히어로 버튼 | 200px 두 개 나란히 | 164px 두 개 나란히 | 156px 두 개 나란히 |
| 차량 카드 제목 | 48px | 40px | 40px |
| 차량 카드 | 1024x580px | 거의 전체 폭 | 330x520px |
| 차량 카드 버튼 | 160px | 258px | 145px |

390 폭에서도 히어로 버튼은 세로로 쌓이지 않고 나란히 남는다 [src:1]. 기본 버튼 규칙은 599px 이하에서 폭을 채우도록 되어 있다 [src:2].

터치 대상 높이는 버튼 40px, 펼친 메뉴 항목 56px, 헤더 "메뉴" 버튼 32px, 쿠키 버튼 36px 다. 44px 이상을 기준으로 삼는 제품이라면 버튼 높이를 키워 쓴다.

## Known Gaps

- 홈 한 화면만 쟀다. 차량 상세, 주문, 매장, 계정 화면은 값이 다를 수 있다.
- 1440 폭과 390 폭은 창을 바꾸지 않고 같은 페이지를 해당 폭의 틀에 띄워 쟀다. 실제 휴대폰에서 열면 다를 수 있다.
- 흰 버튼 `btn-high-contrast` 의 hover 와 포커스 값은 없다. 이 변형의 규칙이 든 것으로 보이는 별도 도메인 CSS [src:5] 는 브라우저 보안 정책 때문에 규칙을 읽지 못했다.
- 1440 폭에서 메뉴를 눌렀을 때 펼쳐지는 패널은 열어 보지 않았다.
- 입력창, 표, 모달, 토스트, 칩은 CSS 토큰이 있지만 홈에 나타나지 않아 컴포넌트로 싣지 않았다.
- 어두운 배색은 선언 값만 있고 렌더한 화면을 보지 못했다.
- 테슬라의 공식 브랜드 가이드는 따로 조사하지 않았다.

## References

1. https://www.tesla.com/ko_kr — Tesla 대한민국 홈(2026-12-17 렌더 관측)
2. https://www.tesla.com/assets/css/css_4W8SFM2wiyoYhpTQJVeJ0lVLx1d-F0A18iFqTp45cmA.css — 사이트 공통 CSS(`--tds-` 토큰, 테마, 버튼, 헤더, 글꼴 선언)
3. https://www.tesla.com/assets/css/css_yv-Kjvri-b1TrmApP65K3z9P32NPBdO6zWkDSdsCYSY.css — 사이트 보조 CSS(하단 고정 바, 캐러셀 점)
4. https://www.tesla.com/cua/help-me-charge-ui/charging-map-BgehwX7L.css — 충전 지도 CSS
5. https://assets-tcl.tesla.com/tcl-react/1.47.5/tcl-react.umd.css — 페이지 컴포넌트 CSS(규칙을 읽지 못함)
