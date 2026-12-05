"""링크 공유 미리보기 카드(img/og-image.jpg, 1200x630)를 만든다.

tools/og-image.html을 Edge(헤드리스)로 찍은 뒤 Pillow로 크기를 맞추고 JPG로 저장한다(사진이 있어 PNG보다 작고 깨끗하다).
카드 문구나 사진을 바꾸면 이 스크립트를 다시 실행한다.
    python tools/build-og-image.py
"""
import os
import pathlib
import subprocess
import tempfile

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'tools' / 'og-image.html'
OUTPUT = ROOT / 'img' / 'og-image.jpg'
EDGE_CANDIDATES = [
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
]


def find_edge():
    for path in EDGE_CANDIDATES:
        if os.path.exists(path):
            return path
    raise SystemExit('Microsoft Edge를 찾지 못했습니다.')


def main():
    with tempfile.TemporaryDirectory() as tmp:
        shot = pathlib.Path(tmp) / 'shot.png'
        subprocess.run([
            find_edge(), '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--force-device-scale-factor=1', '--window-size=1200,630',
            '--virtual-time-budget=3000', f'--user-data-dir={tmp}',
            f'--screenshot={shot}', SOURCE.as_uri(),
        ], check=True, capture_output=True)
        image = Image.open(shot).convert('RGB').crop((0, 0, 1200, 630))
    image.save(OUTPUT, quality=88, optimize=True, progressive=True)
    print(f'{OUTPUT.relative_to(ROOT)}: {OUTPUT.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
