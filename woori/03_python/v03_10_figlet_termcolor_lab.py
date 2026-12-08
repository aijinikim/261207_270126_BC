import pyfiglet
from termcolor import colored

# pyfiglet + colored를 동시에 적용된 문자를 만들어주세요!
# 적용된 문자 변수 이름 : py_color_sentence

py_text = pyfiglet.figlet_format("Python")
py_color_sentence = colored(py_text, "yellow", "on_blue", ["bold"])
print(py_color_sentence)
#  ____        _   _                 
# |  _ \ _   _| |_| |__   ___  _ __  
# | |_) | | | | __| '_ \ / _ \| '_ \ 
# |  __/| |_| | |_| | | | (_) | | | |
# |_|    \__, |\__|_| |_|\___/|_| |_|
#        |___/                       
