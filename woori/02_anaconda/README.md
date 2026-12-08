# 02. Anaconda

> 출처: https://261207-260126-bucheon.vercel.app/anaconda.html
> 한 줄 요약: **프로젝트마다 독립된 Python 환경(가상환경)을 만들고 관리하는 도구**

## 핵심 정리

| # | 주제 | 핵심 |
|---|------|------|
| 01 | Anaconda란? | 프로젝트별로 분리된 "방"(가상환경)을 만들어 주는 관리자 |
| 02 | 설치 | 설치 파일 실행 → **Add to PATH 체크** → `conda --version` 으로 확인 |
| 03 | 가상환경 관리 | 생성 → 활성화 → 작업 → 비활성화 → 삭제 |
| 04 | 라이브러리 설치 | 환경을 활성화한 뒤 `pip install` |
| 06 | 환경 내보내기·공유 | `environment.yml` 하나로 같은 환경을 복원 |

## 01. Anaconda란?

집 비유로 이해한다.

| 집 비유 | 코딩 |
|---------|------|
| 집 | 내 컴퓨터 |
| 방 (주방·거실·안방) | 가상환경 (프로젝트마다 하나) |
| 방마다 다른 도구 | 환경마다 다른 라이브러리·버전 |
| 집 관리자 | Anaconda |

- **가상환경**: 프로젝트 전용으로 분리된 Python + 라이브러리 묶음. 환경끼리 서로 간섭하지 않는다.
- **라이브러리**: 남이 만들어 둔 코드 묶음 (예: numpy, pandas)

## 02. 설치

1. 설치 파일 다운로드 (`Anaconda3-…-Windows-x86_64.exe`, https://repo.anaconda.com/archive/)
2. 더블클릭 → Next → I Agree → **Just Me**
3. 설치 경로는 기본값 그대로 Next
4. **Add to PATH 체크** 후 Install (꼭 체크할 단계)

설치 확인:

```bash
conda --version
conda info
python --version
```

## 03. 가상환경 관리

```
생성(create) → 들어가기(activate) → 작업(pip install) → 나오기(deactivate) → 삭제(env remove)
```

| 동작 | 명령어 |
|------|--------|
| 생성 (기본 형식) | `conda create -n 환경이름 python=3.11` |
| 생성 (이 과정) | `conda create -n bucheon python=3.11` |
| 활성화 | `conda activate bucheon` |
| 비활성화 | `conda deactivate` |
| 환경 목록 | `conda env list` |
| 환경 삭제 | `conda env remove -n bucheon` |
| 정보 확인 | `conda info` |
| conda 업데이트 | `conda update conda` |
| 캐시 정리 | `conda clean --all` |

## 04. 라이브러리 설치 (pip)

활성화한 환경 **안에서** 설치한다.

```bash
pip install library-name
```

> 이 노드에는 비밀번호로 잠긴 "고급 설치" 항목이 있다. (다중 설치, 파일에서 설치, 특정 버전, 업그레이드, 목록 조회)

## 06. 환경 내보내기 & 공유

```
내 환경 → env export → environment.yml → 팀원에게 전달 → env create -f → 같은 환경 복원
```

```bash
# 내보내기
conda env export > environment.yml

# 복원 (팀원)
conda env create -f environment.yml
```

> 이 노드에는 비밀번호로 잠긴 "의존성 추출" 항목이 있다. (설치된 라이브러리 목록을 `requirements.txt` 로 저장)

## 한 장 요약

1. Anaconda = 프로젝트별 **독립 환경** 관리자
2. 설치 시 **Add to PATH** 체크, `conda --version` 으로 확인
3. 환경 흐름: `create -n` → `activate` → `pip install` → `deactivate`
4. 이 과정의 환경 이름은 **`bucheon`** (Python 3.11)
5. 공유는 `environment.yml` (`env export` / `env create -f`)

> 참고: 사이트에는 05번 카드가 없다 (01·02·03·04·06 순서).
