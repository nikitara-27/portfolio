"""Makes the smaller WebP copies the landing page and the Cense case study
show, so phones never download (or decode) the full-size originals.

Each copy is about 2x the largest size it's shown at (phone copies 2x the
phone size). The originals stay as they are: the lightbox opens those.

    python3 scripts/make-image-sizes.py

Re-run it after replacing any of the source images below. Needs Pillow.
(The static Cense hero frames, public/assets/cense/sized/cense-hero-*.webp,
are screenshots of <cense-hero> at rest; they're not made here.)
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC_IMAGES = ROOT / 'src/assets/images'
CENSE = ROOT / 'public/assets/cense'
SIZED = CENSE / 'sized'
PUBLIC_IMAGES = ROOT / 'public/assets/images'
# Originals that aren't shown on the site themselves (not published).
DESIGN_SOURCE = ROOT / 'design-source'


def save(img, out, width, quality=82):
    """Resizes to `width` (keeping the shape) and saves as WebP."""
    if img.width > width:
        height = round(img.height * width / img.width)
        img = img.resize((width, height), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, 'WEBP', quality=quality, method=6)
    print(f'{out.relative_to(ROOT)}  {img.width}x{img.height}  {out.stat().st_size // 1024} KB')


def load(path):
    img = Image.open(path)
    return img.convert('RGBA') if img.mode in ('RGBA', 'LA', 'P') else img.convert('RGB')


# Landing cards and "Next project" covers: up to 602px wide on desktop,
# ~334px on phones.
for name in ['luce-mockup.jpg', 'homeward-mockup.jpg', 'bhacks-mockup.jpg']:
    img = load(SRC_IMAGES / name)
    stem = Path(name).stem
    save(img, SRC_IMAGES / f'{stem}-720.webp', 720, 80)
    save(img, SRC_IMAGES / f'{stem}-1200.webp', 1200, 80)
    # "Next project" cover: 280 x 175 on desktop, 112 x 80 on phones.
    save(img, SRC_IMAGES / f'{stem}-240.webp', 240, 80)
    save(img, SRC_IMAGES / f'{stem}-560.webp', 560, 80)

# "Where I've been" logos: 52px circles (Figma's mark is shown at 87px,
# BostonHacks' at 29px).
for name, width in [('bendi-logo.png', 104), ('bu-spark.png', 104), ('figma.png', 176), ('bostonhacks-white.png', 64)]:
    save(load(SRC_IMAGES / 'logos' / name), SRC_IMAGES / 'logos' / f'{Path(name).stem}-{width}.webp', width, 90)

# Phone screenshots (780px wide): ~140px on phones, 240px max on desktop.
SCREENS = [
    'journey-1', 'journey-2', 'journey-3', 'journey-4', 'journey-5', 'before-results', 'before-checklist',
    'after-constellation', 'after-constellation2', 'results-three-options', 'results-compare', 'results-card-page',
]
for stem in SCREENS:
    img = load(CENSE / f'{stem}.png')
    save(img, SIZED / f'{stem}-280.webp', 280, 85)
    save(img, SIZED / f'{stem}-480.webp', 480, 85)

# The palette sheet, cropped to what the page shows (x 64-2604, y 420-1702):
# 353px wide on phones, 479px on desktop.
palette = load(CENSE / 'colorpalette.png').crop((64, 420, 2604, 1702))
save(palette, SIZED / 'palette-720.webp', 720, 85)
save(palette, SIZED / 'palette-960.webp', 960, 85)

# Penny: 129px wide on phones, 175px on desktop.
penny = load(CENSE / 'astronautpenny.png')
save(penny, SIZED / 'astronautpenny-260.webp', 260, 85)
save(penny, SIZED / 'astronautpenny-360.webp', 360, 85)

# Design system overview: 336px on phones, 884px on desktop. The lightbox
# opens the original.
overview = load(CENSE / 'design-system-overview.png')
save(overview, SIZED / 'design-system-overview-720.webp', 720, 85)
save(overview, SIZED / 'design-system-overview-1600.webp', 1600, 85)

# Footer cats: the loaf is 130px wide at most, the sitting cat 163px.
save(load(DESIGN_SOURCE / 'cat-loaf.webp'), PUBLIC_IMAGES / 'cat-loaf-260.webp', 260, 90)
save(load(DESIGN_SOURCE / 'cat-sitting.webp'), PUBLIC_IMAGES / 'cat-sitting-326.webp', 326, 90)

# Cense team photo at Demo Day (design-source/IMG_4181.jpg, 5712 x 4284):
# full column width, 336px on phones and up to 900px on desktop. The 1800 copy
# is for sharp desktop screens.
team = ImageOps.exif_transpose(Image.open(DESIGN_SOURCE / 'IMG_4181.jpg')).convert('RGB')
save(team, SIZED / 'team-demo-day-720.webp', 720, 80)
save(team, SIZED / 'team-demo-day-1200.webp', 1200, 80)
save(team, SIZED / 'team-demo-day-1800.webp', 1800, 80)

# Cense Demo Day poster (design-source/cense-demo-day-poster.png, 3840 x 2160,
# supplied as "Cense — Demo Day Poster v2.png"): full column width. The 2400
# copy is what the lightbox opens, so the small text stays readable.
poster = load(DESIGN_SOURCE / 'cense-demo-day-poster.png').convert('RGB')
save(poster, SIZED / 'demo-day-poster-720.webp', 720, 85)
save(poster, SIZED / 'demo-day-poster-1800.webp', 1800, 85)
save(poster, SIZED / 'demo-day-poster-2400.webp', 2400, 85)
