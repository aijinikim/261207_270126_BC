from transformers import pipeline
from deep_translator import MyMemoryTranslator

def trans_en_to_ko(sentence):
    translated_sen = MyMemoryTranslator(source="en-US", target="ko-KR").translate(sentence)
    return translated_sen

# 1. 요약 파이프라인 생성
summarizer = pipeline("summarization", model="t5-small")

# 2. 요약할 원문
text = """
My Heart Is Afraid that it will have to suffer," the boy told the alchemist one night as they looked up at the moonless sky."Tell your heart that the fear of suffering is worse than the suffering itself. And that no heart has ever suffered when it goes in search of its dreams."
Every few decades a book is published that changes the lives of its readers forever. The Alchemist is such a book. With over a million and a half copies sold around the world, The Alchemist has already established itself as a modern classic, universally admired. Paulo Coelho's charming fable, now available in English for the first time, will enchant and inspire an even wider audience of readers for generations to come.

The Alchemist is the magical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure as extravagant as any ever found. From his home in Spain he journeys to the markets of Tangiers and across the Egyptian desert to a fateful encounter with the alchemist.

The story of the treasures Santiago finds along the way teaches us, as only a few stories have done, about the essential wisdom of listening to our hearts, learning to read the omens strewn along life's path, and, above all, following our dreams.
"""

# 3. 요약 실행
summary = summarizer(
    text,
    min_length=50,  # 최소 토큰 수
    max_length=70,  # 최대 토큰 수
    do_sample=False # 매번 동일 결과
)

# 4. 결과 출력
sum_text = summary[0]["summary_text"]
print(f"요약된 문장 : {sum_text}")
# 요약된 문장 : every few decades a book is published that changes the lives of its readers forever . Paulo Coelho's charming fable, now available in English for the first time, will enchant and inspire an even wider audience of readers for generations to come .

kr_sum_text = trans_en_to_ko(sum_text)
print(f"번역된 문장 : {kr_sum_text}")
# 번역된 문장 : 몇십 년에 한 번씩 독자들의 삶을 영원히 바꾸는 책이 출간됩니다. 이제 처음으로 영어로 출간되는 파울로 코엘료의 매력적인 우화는 앞으로 수 세대에 걸쳐 더욱 많은 독자층을 매료시키고 영감을 줄 것입니다.