"""css/style.css 를 읽어 다크 모드용 덮어쓰기 규칙(css/dark.css)을 생성한다.

style.css 의 색을 고친 뒤에는 이 스크립트를 다시 실행한다:
    python tools/build-dark-css.py

규칙은 html[data-theme="dark"] 아래에서만 적용된다.
색은 쓰임(글자 / 배경 / 테두리)에 따라 변환한다.
  - 글자: 어두운 글자 -> 밝은 글자, 앰버 글자 -> 밝은 앰버
  - 배경: 흰색·크림 -> 짙은 남색 계열 표면, 남색 블록 -> 조금 밝은 남색
  - 테두리: 밝은 선 -> 어두운 선
밝은 글자(흰색·노랑)와 반투명 색은 그대로 둔다.
"""
import colorsys, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, DST = ROOT / 'css/style.css', ROOT / 'css/dark.css'
PREFIX = 'html[data-theme="dark"]'
NAVY_HUE = 214 / 360                                        # 무채색 표면·글자에 입힐 남색 기운
BRAND_WARM = ('.biz-visual',)                               # 실제 브랜드 색이라 따뜻한 색을 유지하는 요소
KEEP_WARM = False
NAMED = {'white': '#ffffff', 'black': '#000000'}
HEX = r'#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b'
COLOR = re.compile(HEX + r'|\b(?:white|black)\b')

def parse(c):
    c = NAMED.get(c, c).lstrip('#')
    if len(c) == 3: c = ''.join(x * 2 for x in c)
    rgb = [int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return rgb, (c[6:8] if len(c) == 8 else '')

def fmt(h, l, s, alpha=''):
    r, g, b = colorsys.hls_to_rgb(h, max(0, min(1, l)), max(0, min(1, s)))
    return '#%02x%02x%02x' % tuple(round(v * 255) for v in (r, g, b)) + alpha

def hls(c):
    rgb, a = parse(c)
    h, l, s = colorsys.rgb_to_hls(*rgb)
    return h, l, s, a

def text(c):
    h, l, s, a = hls(c)
    if l >= 0.6: return c                                   # 이미 밝은 글자(흰색, 노랑 등)
    H = h * 360
    if 15 <= H <= 55 and s > 0.35: return fmt(36 / 360, 0.66, 0.95, a)   # 앰버 강조 글자
    if 80 <= H <= 180 and s > 0.2: return fmt(h, 0.72, min(s, 0.45), a)  # 초록 글자
    return fmt(NAVY_HUE, 0.93 - (max(l, 0.15) - 0.15) * 0.75, min(max(s, 0.12), 0.25), a)  # 본문·보조 글자

def bg(c):
    h, l, s, a = hls(c)
    if a and int(a, 16) < 0x99: return c                    # 반투명 오버레이는 그대로
    if l > 0.75:                                            # 흰색·크림·연한 틴트 -> 어두운 표면
        if s > 0.35:                                         # 색이 있는 연한 배지·박스
            if 15 <= h * 360 <= 60 and not KEEP_WARM:          # 앰버·베이지 틴트 -> 남색 (갈색으로 보이지 않게)
                return fmt(NAVY_HUE, 0.19, 0.32, a)
            return fmt(h, 0.17, min(s, 0.45), a)
        return fmt(NAVY_HUE, max(0.085, min(0.145, 0.145 - (1 - l) * 0.7)), 0.32, a)
    if l > 0.55: return fmt(NAVY_HUE, 0.22, 0.25, a)         # 밝은 회색 칩
    if l < 0.3 and 190 <= h * 360 <= 240:                   # 남색 블록 -> 표면과 구분되게 조금 밝게
        return fmt(h, l + 0.05, min(1, s * 1.1), a)
    return c

def border(c):
    h, l, s, a = hls(c)
    if a and int(a, 16) < 0x99: return c
    if l > 0.6 and s < 0.6: return fmt(NAVY_HUE, 0.25, 0.2, a)
    if l < 0.3 and 190 <= h * 360 <= 240: return bg(c)      # 남색 테두리는 남색 배경과 같이
    return c

def role(prop):
    if prop in ('color', 'fill', 'stroke', 'caret-color') or prop.endswith('text-fill-color') or prop == 'text-decoration-color':
        return text
    if prop.startswith('background'): return bg
    if prop.startswith('border') or prop.startswith('outline'): return border
    return None                                             # 그림자 등은 그대로

src = SRC.read_text(encoding='utf-8')
root_vars = dict(re.findall(r'--([\w-]+):(#[0-9a-fA-F]{3,8})', re.search(r':root\{([^}]*)\}', src).group(1)))
VAR_ROLE = {'cream': bg, 'white': bg, 'navy': bg, 'navy2': bg, 'ink': text, 'muted': text, 'line': border}

def blocks(css):
    """중첩 블록(@media)을 포함해 (prelude, body) 를 차례로 돌려준다."""
    i, n = 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: return
        prelude, depth, k = css[i:j].strip(), 1, j + 1
        while depth:
            depth += {'{': 1, '}': -1}.get(css[k], 0); k += 1
        yield prelude, css[j + 1:k - 1]
        i = k

def split_sel(sel):
    out, depth, cur = [], 0, ''
    for ch in sel:
        depth += {'(': 1, ')': -1}.get(ch, 0)
        if ch == ',' and depth == 0: out.append(cur); cur = ''
        else: cur += ch
    return out + [cur]

def scope(sel):
    parts = []
    for s in split_sel(sel):
        s = s.strip()
        if s.startswith(':root'): parts.append(PREFIX + s[5:])
        elif re.match(r'html\b', s): parts.append(PREFIX + s[4:])
        else: parts.append(f'{PREFIX} {s}')
    return ','.join(parts)

def convert(body, selector):
    global KEEP_WARM
    KEEP_WARM = any(b in selector for b in BRAND_WARM)
    decls = []
    for d in body.split(';'):
        if ':' not in d: continue
        prop, val = (x.strip() for x in d.split(':', 1))
        if selector.strip() == ':root' and prop.startswith('--'):
            f = VAR_ROLE.get(prop[2:])
            if f: decls.append(f'{prop}:{COLOR.sub(lambda m: f(m.group(0).lower()), val)}')
            continue
        f = role(prop)
        if not f: continue
        resolved = re.sub(r'var\(--([\w-]+)\)', lambda m: root_vars.get(m.group(1), m.group(0)), val)
        new = COLOR.sub(lambda m: f(m.group(0).lower()), resolved)
        if new != resolved or (resolved != val and COLOR.search(resolved)):
            decls.append(f'{prop}:{new}')
    return ';'.join(decls)

def walk(css):
    out = []
    for prelude, body in blocks(css):
        if prelude.startswith('@media') or prelude.startswith('@supports'):
            inner = walk(body)
            if inner: out.append(f'{prelude}{{{inner}}}')
        elif not prelude.startswith('@'):
            d = convert(body, prelude)
            if d: out.append(f'{scope(prelude)}{{{d}}}')
    return ''.join(out)

extra = (
    f'{PREFIX}{{color-scheme:dark}}'
    # 기술 스택의 검은 브랜드 로고(Vercel, GitHub, Next.js)는 밝게
    f'{PREFIX} .tech-brand[fill="#171717"],{PREFIX} .tech-brand[fill="#24292F"],{PREFIX} .tech-brand[fill="#121212"]{{fill:#e6edf5}}'
    # 밝은 배경의 일러스트가 눈부시지 않게 살짝 낮춤
    f'{PREFIX} img[src$=".svg"]{{filter:brightness(.9)}}'
    # 흰 박스의 청회색 그라데이션: 자동 변환하면 거의 단색이 되므로 다크용 그라데이션을 직접 지정
    f'{PREFIX} .panel{{background:linear-gradient(165deg,#192331 0%,#1b2738 45%,#22344c 100%)}}'
    f'{PREFIX} .hero{{background:linear-gradient(155deg,#192331 0%,#1b2738 45%,#233650 100%)}}'
)
header = '/* 자동 생성 파일: 직접 고치지 말고 tools/build-dark-css.py 를 실행하세요. */\n'
DST.write_text(header + walk(src) + extra + '\n', encoding='utf-8', newline='\n')
print(f'wrote {DST.relative_to(ROOT)} ({DST.stat().st_size} bytes)')
