# Text to Image
import os
from huggingface_hub import InferenceClient

client = InferenceClient(
    provider="fal-ai",
    api_key=os.environ["HF_TOKEN"],
)

q = input("생성할 이미지를 설명해주세요 : ")

# output is a PIL.Image object
image = client.text_to_image(
    q,
    model="black-forest-labs/FLUX.1-dev",
)

image.save("./tti_result.jpg")
print("이미지 생성 완료!")

# 학원에서 수강생들을 알려주는 선생님의 이미지를 생성해줘 뷰 포인트는 드론 뷰로
# Generate an image of a teacher teaching students at an academy, with the view point set to drone perspective