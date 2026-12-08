# 심화_AI기반 지능형 솔루션 개발 과정 — 학습 사이트

부천 과정(2026-12-07 ~ 2027-01-26) 수강생용 학습 허브입니다.
개발 환경 세팅부터 Python, 데이터, YOLO, LLM API, 웹 앱, Claude Code 를 거쳐 팀 프로젝트까지 순서대로 진행합니다.

**👉 https://261207-260126-bucheon.vercel.app**

---

## 공부 순서

```
메인 허브(궤도)에서 주제 선택
        ↓
노드(STEP) 카드 읽고 실습
        ↓
카드 체크박스 ✔ (내 브라우저에 저장)
        ↓
주제의 모든 노드 완료 → 다음 주제 잠금 해제 🔓
```

| 규칙 | 내용 |
|------|------|
| 순차 잠금 | 앞 주제의 체크박스를 **전부** 체크해야 다음 주제가 열립니다 |
| 처음부터 열림 | 이력 · VSCode |
| 진도 저장 위치 | 브라우저 `localStorage` → **다른 PC·브라우저로 옮기면 진도가 따라오지 않습니다** |
| 히든 노드 | Anaconda 에 비밀번호 노드가 있습니다. 비밀번호는 수업 중 공지합니다 |

---

## 커리큘럼

| # | 트랙 | 주제 | 노드 | 실습 폴더 |
|---|------|------|-----:|-----------|
| 1 | 준비 | 이력 | 0 | `practice/01_history` |
| 2 | 준비 | VSCode | 4 | `practice/02_vscode` |
| 3 | Python | Anaconda | 7 | `practice/03_anaconda` |
| 4 | Python | Python | 18 | `practice/04_python` |
| 5 | Python | Data | 7 | `practice/05_data` |
| 6 | 모델 | YOLO (기초 · 심화) | 30 | `practice/06_yolo` |
| 7 | 모델 | OpenAPI | 9 | `practice/07_openapi` |
| 8 | 모델 | Groq API | 4 | `practice/08_groq` |
| 9 | 모델 | HuggingFace | 4 | `practice/09_huggingface` |
| 10 | 모델 | Transformers | 6 | `practice/10_transformers` |
| 11 | 모델 | OCR | 3 | `practice/11_ocr` |
| 12 | 앱 | Streamlit | 3 | `practice/12_streamlit` |
| 13 | 앱 | Gradio | 5 | `practice/13_gradio` |
| 14 | AI 개발 | Claude Web | 5 | `practice/14_claude_web` |
| 15 | AI 개발 | CLAUDE (Claude Code 로드맵) | 48 | `practice/15_claude` |
| 16 | 프로젝트 | TEAM PROJECT | — | `practice/16_project` |

---

## 메인 화면 부가 기능

| 버튼 | 기능 |
|------|------|
| 📎 참고 자료 보기 | 강의 참고 링크 모음 |
| 🎮 게임 플레이 | Python 문법 복습 미니게임 |
| 🎨 웹 튜닝 | 웹 화면 꾸미기 실습 |
| 💬 실시간 채팅 | 강의실 실시간 채팅 (같은 와이파이에서만) |
| 🏆 실시간 토큰 순위 | Claude 토큰 사용량 순위 (같은 와이파이에서만) |

---

## 실습 환경 세팅

```powershell
conda create -n bucheon python=3.11
conda activate bucheon
pip install -r practice/requirements_pipreqs.txt
```

| 항목 | 안내 |
|------|------|
| 실습 실행 | `python practice/<폴더>/<파일>.py` |
| 파일 이름 규칙 | `vNN_MM_설명.py` → NN = 주제 번호, MM = 웹 페이지 노드 번호 |
| YOLO 가중치 · 영상 | 용량 때문에 레포에 없습니다. 수업 중 배포 |

---

## 자주 묻는 질문

| 질문 | 답 |
|------|----|
| 체크했는데 다음 주제가 안 열려요 | 그 주제의 노드를 **전부** 체크했는지 확인하고 새로고침하세요 |
| 진도가 사라졌어요 | 브라우저를 바꿨거나 방문 기록·쿠키를 삭제했을 때 생깁니다. 강사에게 말씀해 주세요 |
| 채팅·순위가 안 열려요 | 강의실 와이파이에 연결돼 있는지 확인하세요 |
| 팝업이 막혀요 | 주소창 오른쪽의 팝업 차단 아이콘에서 이 사이트를 허용하세요 |
