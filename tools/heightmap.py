#!/usr/bin/env python3
"""Make data/elevation.png: the height of the land and the depth of the sea
around Sahul, one cell to two and a half minutes of arc (about 4.6 kilometres).

    python3 -I tools/heightmap.py TILE_DIR data/elevation.png

TILE_DIR is an empty folder to keep the downloaded tiles in. The tiles are
the Terrarium terrain tiles from the AWS Open Data registry (Mapzen's
blend of ETOPO1, GMTED2010, SRTM and others; see SOURCES.md). A hundred and
ten of them at zoom 6 cover the map.

A cell's height in metres is (R * 256 + G) - 32768 in the PNG.
"""
import math
import os
import struct
import sys
import urllib.request
import zlib

ZOOM = 6
XS = range(50, 61)
YS = range(31, 41)
URL = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png"

# The map. js/land.js holds the same numbers.
LON0, LAT0 = 105.0, 2.0     # top left corner
PER = 24                    # cells to a degree
W, H = 1320, 1128           # to 160 E, 45 S


def fetch(folder):
    for x in XS:
        for y in YS:
            path = os.path.join(folder, "%d_%d.png" % (x, y))
            if os.path.exists(path):
                continue
            req = urllib.request.Request(URL % (ZOOM, x, y),
                                         headers={"User-Agent": "curl"})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            with open(path, "wb") as f:
                f.write(data)


def read_png(path):
    """An 8-bit RGB or RGBA PNG as (width, height, channels, bytes)."""
    with open(path, "rb") as f:
        data = f.read()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(path + " is not a PNG")
    pos, idat, head = 8, [], None
    while pos < len(data):
        n = struct.unpack(">I", data[pos:pos + 4])[0]
        kind = data[pos + 4:pos + 8]
        body = data[pos + 8:pos + 8 + n]
        pos += 12 + n
        if kind == b"IHDR":
            head = struct.unpack(">IIBBBBB", body)
        elif kind == b"IDAT":
            idat.append(body)
    w, h, depth, colour, _, _, lace = head
    if depth != 8 or colour not in (2, 6) or lace:
        raise ValueError(path + " is not plain 8-bit colour")
    bpp = 3 if colour == 2 else 4
    raw = zlib.decompress(b"".join(idat))
    row = w * bpp
    out = bytearray(h * row)
    prev = bytearray(row)
    p = 0
    for y in range(h):
        kind = raw[p]
        line = bytearray(raw[p + 1:p + 1 + row])
        p += 1 + row
        if kind == 1:
            for i in range(bpp, row):
                line[i] = (line[i] + line[i - bpp]) & 255
        elif kind == 2:
            for i in range(row):
                line[i] = (line[i] + prev[i]) & 255
        elif kind == 3:
            for i in range(row):
                a = line[i - bpp] if i >= bpp else 0
                line[i] = (line[i] + ((a + prev[i]) >> 1)) & 255
        elif kind == 4:
            for i in range(row):
                a = line[i - bpp] if i >= bpp else 0
                b = prev[i]
                c = prev[i - bpp] if i >= bpp else 0
                pa, pb, pc = abs(b - c), abs(a - c), abs(a + b - 2 * c)
                pred = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                line[i] = (line[i] + pred) & 255
        out[y * row:(y + 1) * row] = line
        prev = line
    return w, h, bpp, out


def mosaic(folder):
    side = 256
    mw, mh = side * len(XS), side * len(YS)
    grid = [0.0] * (mw * mh)
    for xi, x in enumerate(XS):
        for yi, y in enumerate(YS):
            w, h, bpp, px = read_png(os.path.join(folder, "%d_%d.png" % (x, y)))
            if (w, h) != (side, side):
                raise ValueError("a tile is not 256 square")
            for j in range(side):
                base = (yi * side + j) * mw + xi * side
                o = j * side * bpp
                for i in range(side):
                    q = o + i * bpp
                    grid[base + i] = px[q] * 256 + px[q + 1] + px[q + 2] / 256 - 32768
    return mw, mh, grid


def main(folder, out):
    os.makedirs(folder, exist_ok=True)
    fetch(folder)
    mw, mh, grid = mosaic(folder)
    world = 256 * 2 ** ZOOM
    ox, oy = XS[0] * 256, YS[0] * 256

    def at(lon, lat):
        fx = (lon + 180) / 360 * world - ox - 0.5
        r = math.radians(lat)
        fy = (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * world - oy - 0.5
        fx = min(max(fx, 0), mw - 1.001)
        fy = min(max(fy, 0), mh - 1.001)
        x, y = int(fx), int(fy)
        tx, ty = fx - x, fy - y
        a = grid[y * mw + x] * (1 - tx) + grid[y * mw + x + 1] * tx
        b = grid[(y + 1) * mw + x] * (1 - tx) + grid[(y + 1) * mw + x + 1] * tx
        return a * (1 - ty) + b * ty

    rows = []
    for j in range(H):
        line = bytearray(1 + W * 3)
        for i in range(W):
            total = 0.0
            for sj in (1, 3, 5):
                for si in (1, 3, 5):
                    total += at(LON0 + (i + si / 6) / PER, LAT0 - (j + sj / 6) / PER)
            v = int(round(total / 9)) + 32768
            v = min(max(v, 0), 65535)
            line[1 + i * 3] = v >> 8
            line[2 + i * 3] = v & 255
        rows.append(bytes(line))

    def chunk(kind, body):
        return (struct.pack(">I", len(body)) + kind + body
                + struct.pack(">I", zlib.crc32(kind + body) & 0xffffffff))

    png = (b"\x89PNG\r\n\x1a\n"
           + chunk(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(b"".join(rows), 9))
           + chunk(b"IEND", b""))
    with open(out, "wb") as f:
        f.write(png)
    print("%s: %d by %d cells, %d bytes" % (out, W, H, len(png)))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
