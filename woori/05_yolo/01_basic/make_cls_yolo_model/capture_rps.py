"""
가위·바위·보 데이터 수집 도구 (웹캠)

실행:  python capture_rps.py --session s1
  - 촬영할 때마다 --session 값을 바꾸세요 (s1, s2, s3 ...)
    조명·배경·손 방향을 바꿀 때마다 새 세션으로 찍으면,
    나중에 "세션 단위"로 train/val/test 를 나눌 수 있습니다.

키 조작 (미리보기 창이 선택된 상태에서):
  r : rock(바위)     1장 저장
  p : paper(보)      1장 저장
  s : scissors(가위) 1장 저장
  q : 종료

저장 위치: dataset_rps/_raw/<클래스>/
  → 다 모은 뒤 train/val/test 로 나누는 것은 다음 단계에서 합니다.
"""
import argparse
import os

import cv2

RAW_DIR = os.path.join("dataset_rps", "_raw")
KEY_TO_CLASS = {ord("r"): "rock", ord("p"): "paper", ord("s"): "scissors"}


def make_filename(class_name: str, session: str, index: int) -> str:
    """저장할 파일 이름을 만들어 돌려준다. (예: 'rock_s1_0001.jpg')"""
    # (선택 과제) 웹캠으로 직접 테스트 사진을 모을 때, 파일 이름 규칙을 정해 return 하세요.
    raise NotImplementedError


def count_images(class_name: str) -> int:
    folder = os.path.join(RAW_DIR, class_name)
    return len([f for f in os.listdir(folder) if f.lower().endswith(".jpg")])


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--session", required=True, help="촬영 세션 이름 (예: s1)")
    parser.add_argument("--camera", type=int, default=0, help="카메라 번호")
    args = parser.parse_args()

    for c in KEY_TO_CLASS.values():
        os.makedirs(os.path.join(RAW_DIR, c), exist_ok=True)

    cap = cv2.VideoCapture(args.camera)
    if not cap.isOpened():
        print("카메라를 열 수 없습니다. --camera 번호를 바꿔보세요.")
        return

    # 이번 세션에서 클래스별로 몇 장 찍었는지 (파일 번호로 사용)
    session_count = {c: 0 for c in KEY_TO_CLASS.values()}

    print(f"[세션 {args.session}] r/p/s 로 저장, q 로 종료")
    while True:
        ok, frame = cap.read()
        if not ok:
            print("프레임을 읽지 못했습니다.")
            break

        # 화면 표시용 복사본 (저장은 글자 없는 원본 frame)
        view = frame.copy()
        status = "  ".join(f"{c}:{count_images(c)}" for c in KEY_TO_CLASS.values())
        cv2.putText(view, f"session={args.session}  {status}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        cv2.putText(view, "r=rock p=paper s=scissors q=quit", (10, 60),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
        cv2.imshow("capture_rps", view)

        key = cv2.waitKey(1) & 0xFF
        if key == ord("q"):
            break
        if key in KEY_TO_CLASS:
            class_name = KEY_TO_CLASS[key]
            session_count[class_name] += 1
            name = make_filename(class_name, args.session, session_count[class_name])
            path = os.path.join(RAW_DIR, class_name, name)
            if os.path.exists(path):
                print(f"[경고] 이미 있는 파일이라 건너뜀: {path}")
                continue
            cv2.imwrite(path, frame)
            print(f"저장: {path}")

    cap.release()
    cv2.destroyAllWindows()
    print("최종 장수:", {c: count_images(c) for c in KEY_TO_CLASS.values()})


if __name__ == "__main__":
    main()
