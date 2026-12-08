import pyfiglet
from termcolor import colored

# pyfiglet + colored 를 적용한 함수 정의 후 호출
# 1. 타입 힌트, 2. 반환 힌트, 3. 독스트링

def print_color_figlet(sentence: str,
                       color: str = "yellow",
                       back_color: str = "on_yellow") -> None:
    """
    입력된 문자열을 pyfiglet 으로 바꾸고 색을 입혀 출력합니다.
    매개변수: sentence (str), color (str)
    반환: None — 출력만 수행
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    color_text = colored(py_sentence, color, back_color)
    print(color_text)

print_color_figlet("GOOD", "red", "on_blue")
print_color_figlet("HAPPY", "blue", "on_magenta")