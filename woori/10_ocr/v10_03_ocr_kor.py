# 한글 텍스트 이미지 인식
# 한글 + 영어 텍스트 이미지 인식

import pytesseract
from PIL import Image

# 1. Tesseract 실행 파일 경로 지정
pytesseract.pytesseract.tesseract_cmd = "C:/Program Files/Tesseract-OCR/tesseract.exe"

# 2. 이미지 불러오기
image = Image.open("10_ocr/ocr_kor.png")

# 3. OCR 수행
results = pytesseract.image_to_string(
    image,
    lang="kor"
)

# 4. 결과 출력
print("============")
print(results)
print("============")
"""
============
중간계산서 (주문서)

그린 양꼬치
031-000-0000
경기 성남시 분당구 정자일로 95

[테이블] 기본-3
[발행일시12023-12-21 20:.

:33  [005]101

메뉴명                 단가 수량 금액
양꼬치(오리지널 ＊_ 20,000         5 100.000
양꼬치(매운맛  20.000          2 _ 40000
잡쌀탕수육            23.000          1 23000
볶음밥                   6.000          1 6000
합계금                                                        169.000
부가세 과세물품가액                            152100

부가세                                             16900

승인 번호 없는 현금

0요
>
애

현금매출승인

[발행일시2023-12-21 20:43:33

그린 양꼬치
031-000-0000
경기 성남시 분당구 정자일로 95


============
"""
