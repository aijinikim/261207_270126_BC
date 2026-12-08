# VS Code — 학습 허브 (에디터)

출처: https://261207-260126-bucheon.vercel.app/vscode.html

## 내용 요약

- 개발용 에디터 환경 설정을 다루는 「VS Code — 학습 허브」의 '에디터' 항목입니다.
- 구성
  - VS Code 실험 기능 펫 **Blobby**의 소개와 사용법
  - Python 개발용 **VS Code 로드맵**: 소개, 추천 확장 프로그램, 단축키, AI 시대 개발 방식의 4세대 변화

## 핵심 내용

### Blobby (실험 기능)

- **사용 조건**
  - VS Code 1.141 이상이 필요합니다.
  - 점프 게임은 1.145 이상(2026-11-04 릴리스)이 필요합니다.
  - 버전은 도움말 → 정보에서 확인합니다.
- **실행**
  - `Ctrl+Alt+I`로 채팅 창을 엽니다.
  - 입력칸에 `/vscode-pet`를 입력합니다.
  - 실험 기능이라 바뀌거나 사라질 수 있습니다.
- **반응**
  - 마우스를 따라 눈이 움직입니다.
  - 프롬프트를 입력하면 터미널에서 일합니다.
  - 에이전트가 답을 기다리면 박수를 칩니다.
  - 응답이 끝나면 축하합니다.
  - 20초 동안 가만히 두면 잠듭니다.
- **점프 게임**
  - Agents 창의 새 세션 화면에서 Blobby를 우클릭하고 "Play Jump Game"을 선택합니다.
  - 최고 점수는 이 PC에 저장됩니다.

### Python 추천 확장

- **Python (Microsoft)**: 실행, 인터프리터 선택, Pylance, 디버거를 포함합니다.
- **Error Lens (선택)**: 오류 문구를 코드 줄 끝에 표시합니다.

### 주요 단축키 (Windows)

| 단축키 | 기능 |
|---|---|
| Ctrl+P | 파일 열기 |
| Ctrl+Shift+P | 명령 팔레트 |
| Ctrl+` | 터미널 |
| F5 | 디버그 실행 |
| Ctrl+/ | 주석 토글 |
| Alt+↑↓ | 줄 이동 |
| Ctrl+D | 다중 선택 |
| Shift+F12 | 참조 찾기 |

### 개발 방식의 4세대

1. 수동 코딩
2. IDE 자동완성
3. AI 코드 생성
4. AI 네이티브 (설계부터 검증까지 AI와 협업)

출처: bkit Best Practice (Gamma) 문서

## 참고 링크

- VS Code pet 문서: https://code.visualstudio.com/docs/agents/reference/chat-pet
- VS Code 1.145 릴리스 노트
