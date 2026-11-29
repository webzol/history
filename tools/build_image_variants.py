"""Generate card covers and list thumbnails from the existing repository images."""

from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1] / "miniprogram"
DISCOVER = ("han", "tang", "song", "ming", "qing", "modern")
ARCHIVE = ("han", "tang", "song", "ming", "landscape")


def save(image, path, quality):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "JPEG", quality=quality, optimize=True)


def main():
    for index, era in enumerate(DISCOVER):
        with Image.open(ROOT / "assets" / "paintings" / f"{era}.jpg") as source:
            local = index < 2
            size = (256, 240) if local else (320, 300)
            image = ImageOps.fit(source.convert("RGB"), size, Image.Resampling.LANCZOS)
            directory = ROOT / ("assets/discover" if local else "data/img/discover")
            save(image, directory / f"{era}-v1.jpg", 56 if local else 62)

    for era in ARCHIVE:
        with Image.open(ROOT / "assets" / "paintings" / f"{era}.jpg") as source:
            image = ImageOps.fit(source.convert("RGB"), (720, 184), Image.Resampling.LANCZOS)
            save(image, ROOT / "data/img/archive-banner-v1" / f"{era}.jpg", 57)

    for kind in ("persons", "events"):
        for path in sorted((ROOT / "data/img" / kind).glob("*.jpg")):
            with Image.open(path) as source:
                image = source.convert("RGB")
                image.thumbnail((224, 176), Image.Resampling.LANCZOS)
                save(image, ROOT / "data/img/list-v1" / kind / path.name, 62)


if __name__ == "__main__":
    main()
