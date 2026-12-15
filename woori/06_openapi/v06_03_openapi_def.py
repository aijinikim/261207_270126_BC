import urllib.request   # 인터넷 주소로 자료 요청
import json # 글자로 된 자료를 dict 모양으로 변경
import pandas as pd   # 자료를 엑셀 같은 표로 다루는 도구   # pip install pandas
import os
from dotenv import load_dotenv

load_dotenv()   # .env 의 ITS_API_KEY 불러오기

def its_cctv(cctv_index:int = 77):
    # 1. 키 인증
    key = os.getenv("ITS_API_KEY")

    # 2. 도로 유형(its= 일반도로, ex=고속도로)
    road_type = "its"

    # 3. 관심 영역(경도 위도)
    minX, maxX = 120.95, 127.02
    minY, maxY = 30.55, 37.65
    getType = "json"    # 응답 형식

    # 4. API 파라미터 조립
    url_cctv = (
        f"https://openapi.its.go.kr:9443/cctvInfo"
        f"?apiKey={key}&type={road_type}&cctvType=1"
        f"&minX={minX}&maxX={maxX}"
        f"&minY={minY}&maxY={maxY}"
        f"&getType={getType}"
    )

    # 5. 요청
    reponse = urllib.request.urlopen(url_cctv)
    # print(f"reponse : {reponse}")

    # 6. btyes => str
    json_str = reponse.read().decode("utf-8")   # 사람이 읽을 수 있는 글자
    # print(f"json_str : {json_str}")

    # 7. str => dict
    json_dict = json.loads(json_str)
    # print(f"json_dict : {json_dict}")

    # 8. dict => 데이터프레임
    cctv_play = pd.json_normalize(
        json_dict["response"]["data"]
    )
    # print(f"cctv_play : {cctv_play}")

    # 9. CCTV 영상 출력
    test_url = cctv_play["cctvurl"][cctv_index]
    print(f"선택된 CCTV URL : {test_url}")
    return test_url

# its_cctv 함수로 만들어주세요.
    # 매개변수는 cctv_index
    # 매개변수 기본값 설정
    # 반환값은 cctv url
    # 13:10분 까지 진행