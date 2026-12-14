from ultralytics import YOLO

# 1. 모델 로드
model = YOLO("joeunsung/best.pt")

# 2. 모델 추론
model(
    "sad2.jpg",
    save=True,
    conf=0.1,
    max_det=3,
    save_txt=True,
    visualize=True
)