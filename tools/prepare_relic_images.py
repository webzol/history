"""Build list covers and detail photos from a fetch_relic_assets.js output directory."""

import argparse
import json
import os
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageOps


RESAMPLE = Image.Resampling.LANCZOS
COVER_SIZE = (640, 460)


def gallery_photo(source):
    width, height = COVER_SIZE
    if abs((source.width / source.height) / (width / height) - 1) < 0.1:
        return ImageOps.fit(source, COVER_SIZE, RESAMPLE)

    photo = ImageOps.contain(source, COVER_SIZE, RESAMPLE)
    x = (width - photo.width) // 2
    y = (height - photo.height) // 2
    canvas = Image.new("RGB", COVER_SIZE)
    soft = photo.filter(ImageFilter.GaussianBlur(14))
    mask = Image.new("L", photo.size, 255)
    draw = ImageDraw.Draw(mask)
    canvas.paste(soft, (x, y))

    if x:
        edges = ((0, 0, x), (x + photo.width, photo.width - 1, width - x - photo.width))
        for position, edge, padding in edges:
            if padding:
                strip = soft.crop((edge, 0, edge + 1, photo.height))
                canvas.paste(strip.resize((padding, height)), (position, 0))
        for offset in range(9):
            for column in (offset, photo.width - 1 - offset):
                draw.line((column, 0, column, photo.height), fill=45 + offset * 23)

    if y:
        edges = ((0, 0, y), (y + photo.height, photo.height - 1, height - y - photo.height))
        for position, edge, padding in edges:
            if padding:
                strip = soft.crop((0, edge, photo.width, edge + 1))
                canvas.paste(strip.resize((width, padding)), (0, position))
        for offset in range(12):
            for row in (offset, photo.height - 1 - offset):
                draw.line((0, row, photo.width, row), fill=30 + offset * 19)

    canvas.paste(photo, (x, y), mask)
    return canvas


def process_one(task):
    """单张原图 → 详情图 + 缩略图；返回 (key, ratio)，原图缺失/产物已新返回 None。"""
    root_str, key = task
    root = Path(root_str)
    assets = root / "assets"
    source_path = root / "originals" / f"{key}.jpg"
    detail_path = assets / f"detail-{key}.jpg"
    thumb_path = assets / f"thumb-{key}.jpg"
    if not source_path.exists():
        return None
    # 产物比原图新且齐全则跳过（重跑只处理新增/更新的原图，几千张存量不重算）
    try:
        origin_mtime = source_path.stat().st_mtime
        if (detail_path.exists() and thumb_path.exists()
                and detail_path.stat().st_mtime >= origin_mtime
                and thumb_path.stat().st_mtime >= origin_mtime):
            return None
    except OSError:
        pass
    with Image.open(source_path) as image:
        source = ImageOps.exif_transpose(image).convert("RGB")
    detail = source.copy()
    detail.thumbnail((490, 490), RESAMPLE)
    detail.save(detail_path, quality=55, optimize=True)
    cover = gallery_photo(source).resize((200, 144), RESAMPLE)
    cover.save(thumb_path, quality=66, optimize=True)
    return (key, round(detail.height * 100 / detail.width, 3))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("work_dir", type=Path)
    parser.add_argument("--jobs", type=int, default=0, help="并行进程数，默认取 CPU 核数")
    args = parser.parse_args()
    root = args.work_dir
    manifest = json.loads((root / "sources.json").read_text(encoding="utf-8"))
    assets = root / "assets"
    assets.mkdir(exist_ok=True)

    tasks = [(str(root), item["id"]) for item in manifest["sources"]]
    jobs = args.jobs or min(8, os.cpu_count() or 4)
    changed_ratios = []
    if jobs > 1 and len(tasks) > 50:
        with ProcessPoolExecutor(max_workers=jobs) as pool:
            results = list(pool.map(process_one, tasks, chunksize=16))
    else:
        results = [process_one(task) for task in tasks]
    done = sum(1 for r in results if r)
    missing = len(results) - done  # 缺原图与已是最新的存量
    for key, ratio in (r for r in results if r):
        expected = manifest["expectedRatios"].get(key)
        if expected and ratio != expected:
            changed_ratios.append(f"{key} imageRatio: {ratio}")

    if changed_ratios:
        raise SystemExit("Review image ratios before putting these assets in the package:\n" + "\n".join(changed_ratios))
    size = sum(file.stat().st_size for file in assets.glob("*.jpg"))
    print(f"Prepared {done} images ({size / 1024:.1f} KB, jobs={jobs}) in {assets}"
          + (f"；跳过 {missing} 条（缺原图/已最新）" if missing else ""))


if __name__ == "__main__":
    main()
