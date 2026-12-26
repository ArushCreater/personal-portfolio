"""Packs the real data behind the homepage pixel field into public/field.bin.

Run with the AfterStrike venv, passing that project's folder:
  python scripts/export-field-data.py "../AI Models"

Layout, little endian:
  uint32 x 3   Australian fires, North American fires, world mask bytes
  int16 x 3    per fire: lon * 100, lat * 100, year (Australia first, sorted by date)
  bytes        world land mask, 0.5 degree, 720 x 360 bits, row 0 = 90N
  bytes        Australia land mask, 0.1 degree, 420 x 350 bits, from 112E 10S
"""
import json, struct, sys
from pathlib import Path
import numpy as np
import pandas as pd
from PIL import Image, ImageDraw

src = Path(sys.argv[1]) / "data"
out = Path(__file__).resolve().parent.parent / "public" / "field.bin"

au = pd.read_parquet(src / "processed/agency_fires.parquet")
au = au[au.is_lightning].assign(date=lambda d: pd.to_datetime(d.date)).sort_values("date")
na = pd.read_parquet(src / "processed/agency_fires_na.parquet")
na = na[na.is_lightning].assign(date=lambda d: pd.to_datetime(d.date)).sample(6000, random_state=42)

def pack(d):
    return np.stack([(d.lon * 100).round(), (d.lat * 100).round(), d.date.dt.year], 1).astype("<i2")

land = json.load(open(src / "raw/ne_50m_land.geojson"))
def mask(w, h, lon0, lat0, step):
    im = Image.new("1", (w, h)); dr = ImageDraw.Draw(im)
    for f in land["features"]:
        g = f["geometry"]
        for poly in (g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]):
            for i, ring in enumerate(poly):
                pts = [((x - lon0) / step, (lat0 - y) / step) for x, y, *_ in ring]
                if len(pts) > 2: dr.polygon(pts, fill=0 if i else 1)
    return np.packbits(np.array(im)).tobytes()

world, aus = mask(720, 360, -180, 90, .5), mask(420, 350, 112, -10, .1)
out.write_bytes(struct.pack("<3I", len(au), len(na), len(world)) + pack(au).tobytes() + pack(na).tobytes() + world + aus)
print(len(au), len(na), out.stat().st_size, "bytes")
