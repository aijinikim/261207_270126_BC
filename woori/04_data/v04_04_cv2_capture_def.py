import os
import cv2
from datetime import datetime

# 03번 코드를 함수로 만들어주세요.(10:24 ~ 10:35분 까지)
def capture_images():
    # 코드 작성
    # 1. 사진을 저장할 폴더 준비
    save_dir = "04_data/captured_images"
    os.makedirs(save_dir, exist_ok=True)    # 폴더 없으면 자동으로 만든다.

    # 2. 카메라 On
    cap = cv2.VideoCapture(0)

    # 3. 사진 한장 찍기
    success, frame = cap.read()
    if success:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"{timestamp}.jpg")
        
        # 파일로 저장
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장됐습니다. => 경로 : {file_path}")
    else:
        print("카메라를 찾을 수 없습니다.")

    # 4. 카메라 종료
    cap.release()
    
capture_images()
print("성공적으로 이미지 수집 완료")