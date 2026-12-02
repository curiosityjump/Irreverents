"""The home screen icon (apple-touch-icon), made from the owner's title screen.

DRAFT: the owner, 2026-12-02: "Update the web app home screen icon". No icon
existed (an iPhone used a screenshot of the page). This takes the title
screen as re-authored for the game (assets/ui/title-screen.png), keeps the
whole wordmark (the box content/looks/title.json calls start-title-wordmark,
x 52 to 264) and the scene under it, and fits that to 180x180 on the page's
night colour. To change the picture: edit the crop or point SRC elsewhere,
run `python3 -I tools/art/title/icon.py`, commit the png.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / 'assets/ui/title-screen.png'
OUT = ROOT / 'assets/ui/app-icon-180.png'
NIGHT = (0x14, 0x12, 0x28)  # --night0 in src/client/index.html
SIZE = 180

def main() -> None:
    art = Image.open(SRC).convert('RGB')
    crop = art.crop((52, 0, 264, 180))            # 212 x 180: the wordmark whole
    h = round(crop.height * SIZE / crop.width)    # 153
    crop = crop.resize((SIZE, h), Image.LANCZOS)
    icon = Image.new('RGB', (SIZE, SIZE), NIGHT)  # no alpha: iOS paints alpha black
    icon.paste(crop, (0, (SIZE - h) // 2))
    icon.save(OUT, optimize=True)
    print(OUT.relative_to(ROOT), icon.size)

if __name__ == '__main__':
    main()
