# woori — 수업 실습 정리

부천 과정(2026-12-07 ~ 2027-01-26) 수업 중 직접 작성한 실습 코드 모음입니다.

| 폴더 | 주제 |
|------|------|
| `01_vscode` | VSCode 설치·설정 |
| `02_anaconda` | Anaconda 가상환경 |
| `03_python` | Python 기초 (변수 ~ class, lambda) |
| `04_data` | OpenCV 캡처, 스케줄, 데이터 증강 |
| `05_yolo/01_basic` | YOLO 분류·탐지·포즈·세그멘테이션, 커스텀 학습, 스트림 |
| `05_yolo/02_advance` | 트래킹, 히트맵, 알람, 구역/라인 카운팅, SAHI, 속도, SAM |
| `06_openapi` | ITS 공공데이터 CCTV API + YOLO |
| `07_groq` | Groq LLM API 호출, 챗봇 |
| `08_huggingface` | Hugging Face Inference API (LLM, Text to Image) |
| `09_transformers` | 문장 유사도, 감정 분석, 문장 생성, 요약·번역 |
| `10_ocr` | Tesseract OCR (영어·한글) |
| `11_streamlit` | Streamlit YOLO CCTV 탐지·그래프 |
| `12_gradio` | Gradio 웹 UI (번역, YOLO 탐지, Blocks) |
| `13_claude_web` | Claude 로 만든 웹 계산기 |
| `14_claude` | Claude Code 설정·스킬 |

> API 키·비밀번호는 `.env` 에 두고 코드에서는 `os.getenv(...)` 로 읽습니다. `.env`·모델 가중치(`*.pt`)·영상은 레포에 올리지 않습니다.

## 수업 일지

| 날짜 | 폴더 | 추가·변경 내용 |
|------|------|----------------|
| 2026-12-08 | `03_python` | Python 기초 문법 실습 |
| 2026-12-09 | `04_data`, `05_yolo/01_basic` | OpenCV 캡처·스케줄·증강, YOLO cls/det/pose/seg 기초 |
| 2026-12-14 | `05_yolo` | 기초 06~12 (학습·저장·파라미터·스트림·putText), 심화 01~06 (track, heatmap, alarm, blur, distance) |
| 2026-12-15 | `05_yolo/02_advance` | v05a_07~09 구역 카운팅·마우스로 좌표 얻기·In/Out 라인 카운팅, v05a_10~12 SAHI 슬라이스 추론, v05a_13 속도 추정, v05a_14~15 SAM/FastSAM(텍스트 프롬프트), v05a_16 유사 이미지 검색 앱, v05a_17 Streamlit 추론 UI. v05a_03 알람의 이메일 계정 정보는 `.env` 로 분리 |
| 2026-12-15 | `06_openapi` | ITS CCTV 오픈API 호출 → pandas 정리 → `its_cctv()` 함수화 → CCTV 영상에 YOLO 적용 |
| 2026-12-15 | `07_groq` | Groq API 기본 호출, pyfiglet/termcolor 터미널 챗봇 |
| 2026-12-16 | `08_huggingface`, `09_transformers`, `10_ocr`, `11_streamlit` | Hugging Face LLM·이미지 생성 호출, transformers 문장 유사도·감정 분석·생성·요약·번역, Tesseract OCR, Streamlit YOLO CCTV 탐지 |
| 2026-12-17 | `11_streamlit`, `12_gradio`, `13_claude_web`, `14_claude` | v11_03 탐지 결과 막대그래프, Gradio 기본·번역·YOLO·Blocks 탭 UI, 웹 계산기(기본·공학용·복리·급여 실수령액·적금), Claude Code 설정과 외부 스킬 `blader/humanizer` |
