import random
from pathlib import Path

import cv2

# 손가락 1·2·3 분류 데이터셋 수집
# 키 1/2/3 을 누르고 있는 동안 초록 박스 안을 계속 저장 · q = 종료
CLASSES = {ord("1"): "one", ord("2"): "two", ord("3"): "three"}
ROOT = Path(__file__).parent / "dataset"
ROI = 300  # 박스 한 변(px) — 손이 박스를 꽉 채우게

for split in ("train", "val", "test"):
    for name in CLASSES.values():
        (ROOT / split / name).mkdir(parents=True, exist_ok=True)

cap = cv2.VideoCapture(0)
while True:
    ok, frame = cap.read()
    if not ok:
        break
    frame = cv2.flip(frame, 1)
    h, w = frame.shape[:2]
    x, y = (w - ROI) // 2, (h - ROI) // 2
    crop = frame[y:y + ROI, x:x + ROI].copy()

    key = cv2.waitKey(1) & 0xFF
    if key == ord("q"):
        break
    if key in CLASSES:
        name = CLASSES[key]
        r = random.random()
        split = "train" if r < 0.8 else "val" if r < 0.9 else "test"   # 80 : 10 : 10
        n = len(list((ROOT / split / name).glob("*.jpg")))
        cv2.imwrite(str(ROOT / split / name / f"{name}_{n:04d}.jpg"), crop)

    counts = "  ".join(
        f"{k}:{sum(len(list((ROOT / s / k).glob('*.jpg'))) for s in ('train', 'val', 'test'))}"
        for k in CLASSES.values()
    )
    cv2.rectangle(frame, (x, y), (x + ROI, y + ROI), (0, 255, 0), 2)
    cv2.putText(frame, counts, (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
    cv2.imshow("capture  1/2/3 = save  q = quit", frame)

cap.release()
cv2.destroyAllWindows()
