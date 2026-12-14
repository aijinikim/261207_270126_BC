# 베스트 실험: (exp1~3 끝난 뒤 적기)
# 가위·바위·보 분류 — yolo11n-cls.pt Fine-tuning
from pathlib import Path

from ultralytics import YOLO

HERE = Path(__file__).parent  # 이 파일이 있는 폴더 (어디서 실행해도 경로가 안 꼬임)


def main():
    # 1. 모델 로드 (분류 전용 pretrained)
    model = YOLO("yolo11n-cls.pt")

    # 2. 모델 학습
    model.train(
        data=str(HERE / "dataset"),  # ① 데이터셋 폴더 (안의 train/val 자동 인식)
        epochs=500,          # ② 학습 횟수 — test_run 은 2 로 동작만 확인 → exp1 에서 늘리기
        batch=-1,          # ③ 배치 사이즈
                           #    -1 = GPU 메모리 약 60% 에 맞춰 자동 계산 (CPU·Mac 은 16)
                           #    0.7 = GPU 메모리 70% 에 맞춰 자동 계산 (0~1 비율 직접 지정)
        imgsz=256,         # ④ 이미지 크기 — 제출 규칙: 256 고정
        # TODO(human): exp1(기준 실험)의 patience · freeze · seed 세 줄을 직접 정해 쓰세요.
        patience=10,
        device=0,          # ⑦ 학습 장치 — check_gpu.py: device=0 (GTX 1060)
        # name="test_run",   # ⑧ 결과 폴더 → runs/classify/test_run/  (본 실험은 exp1·exp2·exp3)
        # resume=True,     # ⑨ 끊긴 학습 이어서 하기 — 필요할 때만 주석 해제
    )


# Windows 는 worker 프로세스를 띄울 때 이 파일을 다시 import 한다.
# 이 조건이 없으면 worker 도 학습을 시작하려다 RuntimeError 가 난다.
if __name__ == "__main__":
    main()
