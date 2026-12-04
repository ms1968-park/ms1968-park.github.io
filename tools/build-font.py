"""사이트에 쓰인 글자만 담은 Noto Sans KR 글꼴 파일(fonts/noto-sans-kr.woff2)을 만든다.

index.html, js/main.js, css/style.css 에 새 문구를 넣은 뒤에는 이 스크립트를 다시 실행한다:
    python tools/build-font.py
(처음 한 번은 fonttools, brotli 설치가 필요하다: python -m pip install --user fonttools brotli)

왜 필요한가: 구글 글꼴을 나중에 받아 오면, 새로고침할 때 잠깐 기본 글꼴로 그려졌다가
Noto Sans KR 로 바뀌면서 줄바꿈이 달라져 화면이 밀렸다 돌아온다.
사이트 안에 작은 글꼴 파일을 두고 가장 먼저 불러오면 처음부터 제 글꼴로 그려진다.

다시 만들지 않아도 깨지지는 않는다. 이 파일에 없는 글자는 구글 글꼴(같은 Noto Sans KR)이 채운다.

원본 글꼴(약 10MB, SIL Open Font License)은 처음 실행할 때 google/fonts 저장소에서 받아
tools/.font-cache/ 에 보관한다(git 에는 올리지 않는다).
"""
import re, sys, urllib.request
from pathlib import Path

try:
    from fontTools import subset
    from fontTools.ttLib import TTFont
    from fontTools.varLib import instancer
except ImportError:
    sys.exit('fonttools 가 필요합니다: python -m pip install --user fonttools brotli')

ROOT = Path(__file__).resolve().parent.parent
SOURCES = [ROOT / 'index.html', ROOT / 'js/main.js', ROOT / 'css/style.css']  # 화면에 나올 글자를 모으는 파일
OUT = ROOT / 'fonts/noto-sans-kr.woff2'
CACHE = ROOT / 'tools/.font-cache/NotoSansKR[wght].ttf'
URL = 'https://github.com/google/fonts/raw/main/ofl/notosanskr/NotoSansKR%5Bwght%5D.ttf'
WEIGHTS = (400, 800)                                       # style.css 에서 쓰는 굵기 범위
# 문서에 아직 없어도 자주 쓰일 문장부호
EXTRA = '·•–—‘’“”…→←↑↓×©®™※○●□■△▲▽▼☆★「」『』《》〈〉【】〜～℃％₩'
CSS_ESCAPE = re.compile(r'\\([0-9a-fA-F]{2,6}) ?')         # CSS content 의 \2192 같은 표기


def collect_text():
    chars = {chr(c) for c in range(0x20, 0x7F)}            # 영문·숫자·기호 전부
    chars.update(EXTRA)
    for path in SOURCES:
        text = path.read_text(encoding='utf-8')
        text = re.sub(r'&#x([0-9a-fA-F]+);', lambda m: chr(int(m.group(1), 16)), text)
        text = re.sub(r'&#(\d+);', lambda m: chr(int(m.group(1))), text)
        text = CSS_ESCAPE.sub(lambda m: chr(int(m.group(1), 16)), text)
        chars.update(ch for ch in text if ord(ch) > 0x7E)
    return ''.join(sorted(chars))


def source_font():
    if not CACHE.exists():
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        print('원본 글꼴 받는 중...')
        urllib.request.urlretrieve(URL, CACHE)
    return CACHE


def main():
    text = collect_text()
    font = TTFont(source_font())
    options = subset.Options()
    options.layout_features = ['*']
    options.name_IDs = ['*']
    options.notdef_outline = True
    sub = subset.Subsetter(options)
    sub.populate(text=text)
    sub.subset(font)                                       # 필요한 글자만 남기고
    font = instancer.instantiateVariableFont(font, {'wght': WEIGHTS})  # 쓰는 굵기 범위로 줄인다
    OUT.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = 'woff2'
    font.save(OUT)
    hangul = sum('가' <= c <= '힣' for c in text)
    print(f'{OUT.relative_to(ROOT)}: 글자 {len(text)}개(한글 {hangul}자), {OUT.stat().st_size / 1024:.0f}KB')


if __name__ == '__main__':
    main()
