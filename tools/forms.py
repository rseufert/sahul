#!/usr/bin/env python3
"""Make data/forms.png: the shape of each great landform, from every side.

    python3 -I tools/forms.py TILE_DIR data/forms.png

TILE_DIR is an empty folder to keep the downloaded tiles in. The tiles are
the same Terrarium terrain tiles that tools/heightmap.py uses (see
SOURCES.md), at a finer zoom. Mapzen's notes on them say that on land, at
these zooms, they carry the Shuttle Radar Topography Mission's heights: 30
metres apart, with a nominal quality of 90 metres.

For each landform the picture holds a square of N by N heights, north at
the top, one square under another in the order of FORMS below. A height is
how far the ground stands above the ground around it, in tenths of a
metre: (R * 256 + G) / 10.

"The ground around it" is worked out in one of two ways.
  ring   the heights on a circle round the landform, carried inward as a
         smooth surface (the harmonic one: each point takes the average
         of the circle as seen from it). What stands above that surface
         is the landform. This is right for a rock on a plain, and for a
         peak in a range, whose foot is far lower on one side.
  plain  one level, a low height of the square. This is for a cliff at
         the edge of a range, where the range runs on out of the square;
         the range is faded out toward the edge of the circle.

js/walk.js holds the same names, places and sizes.
"""
import math
import os
import struct
import sys
import time
import urllib.request
import zlib

URL = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png"
N = 128

# name, latitude and longitude of the middle, half the side of the square
# in metres, and how the ground around it is worked out.
FORMS = [
    ("uluru", -25.3450, 131.0330, 3400, "ring"),
    ("katatjuta", -25.2890, 130.7460, 6400, "ring"),
    ("purnululu", -17.4200, 128.4000, 13000, "ring"),
    ("kandimalal", -19.1717, 127.7958, 1300, "ring"),
    ("ikara", -31.5490, 138.5590, 13000, "ring"),
    ("burringurrah", -24.3300, 116.8400, 7500, "ring"),
    ("kosciuszko", -36.4560, 148.2630, 10000, "ring"),
    ("watarrka", -24.2511, 131.5775, 4200, "plain"),
    ("nemangkawi", -4.0780, 137.1580, 10000, "ring"),
]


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


class Tiles:
    """Heights in metres at a longitude and latitude, from tiles at one zoom."""

    def __init__(self, folder, zoom):
        self.folder, self.zoom, self.kept = folder, zoom, {}

    def tile(self, x, y):
        key = (x, y)
        if key not in self.kept:
            path = os.path.join(self.folder, "%d_%d_%d.png" % (self.zoom, x, y))
            if not os.path.exists(path):
                req = urllib.request.Request(URL % (self.zoom, x, y), headers={"User-Agent": "curl"})
                for attempt in range(4):
                    try:
                        with urllib.request.urlopen(req, timeout=60) as r:
                            data = r.read()
                        break
                    except OSError:
                        if attempt == 3:
                            raise
                        time.sleep(2 + 3 * attempt)
                with open(path, "wb") as f:
                    f.write(data)
            w, h, bpp, px = read_png(path)
            if (w, h) != (256, 256):
                raise ValueError("a tile is not 256 square")
            self.kept[key] = (bpp, px)
        return self.kept[key]

    def pixel(self, gx, gy):
        bpp, px = self.tile(gx >> 8, gy >> 8)
        q = ((gy & 255) * 256 + (gx & 255)) * bpp
        return px[q] * 256 + px[q + 1] + px[q + 2] / 256 - 32768

    def at(self, lon, lat):
        world = 256 * 2 ** self.zoom
        fx = (lon + 180) / 360 * world - 0.5
        r = math.radians(lat)
        fy = (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * world - 0.5
        x, y = int(math.floor(fx)), int(math.floor(fy))
        tx, ty = fx - x, fy - y
        a = self.pixel(x, y) * (1 - tx) + self.pixel(x + 1, y) * tx
        b = self.pixel(x, y + 1) * (1 - tx) + self.pixel(x + 1, y + 1) * tx
        return a * (1 - ty) + b * ty


def smooth(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


def shape(folder, name, lat, lon, half, mode):
    cell = 2 * half / N
    # The coarsest zoom whose pixels are no bigger than half a cell, and no finer than the heights themselves.
    zoom = 9
    while zoom < 13 and 156543.03 * math.cos(math.radians(lat)) / 2 ** zoom > cell / 2:
        zoom += 1
    tiles = Tiles(folder, zoom)
    north, east = 1 / 111320.0, 1 / (111320.0 * math.cos(math.radians(lat)))

    def height(x, y):                      # x metres east and y metres north of the middle
        return tiles.at(lon + x * east, lat + y * north)

    def mean(i, j):                        # the height of a cell: the average of nine points in it
        return sum(height(-half + (i + a / 6) * cell, half - (j + b / 6) * cell) for a in (1, 3, 5) for b in (1, 3, 5)) / 9

    grid = [[mean(i, j) for i in range(N)] for j in range(N)]
    top = max(max(row) for row in grid)
    if mode == "ring":
        m = 240
        ring = [height(half * math.sin(2 * math.pi * k / m), half * math.cos(2 * math.pi * k / m)) for k in range(m)]
        # Smoothed a little round the circle, so that one gully on it does not reach far inward.
        ring = [sum(ring[(k + d) % m] for d in range(-4, 5)) / 9 for k in range(m)]
        cs = [(math.sin(2 * math.pi * k / m), math.cos(2 * math.pi * k / m)) for k in range(m)]

        def around(x, y):
            rr = (x * x + y * y) / (half * half)
            if rr >= 0.98:
                k = math.atan2(x, y) / (2 * math.pi) * m
                a = int(math.floor(k)) % m
                t = k - math.floor(k)
                return ring[a] * (1 - t) + ring[(a + 1) % m] * t
            px, py = x / half, y / half
            total = weight = 0.0
            for k in range(m):
                w = (1 - rr) / (1 - 2 * (px * cs[k][0] + py * cs[k][1]) + rr)
                total += w * ring[k]
                weight += w
            return total / weight
        fade = (0.90, 1.0)
    else:
        flat = sorted(v for row in grid for v in row)
        level = flat[int(len(flat) * 0.08)]

        def around(x, y):
            return level
        fade = (0.78, 1.0)

    rise = [[0.0] * N for _ in range(N)]
    for j in range(N):
        for i in range(N):
            x, y = -half + (i + 0.5) * cell, half - (j + 0.5) * cell
            r = math.hypot(x, y) / half
            if r >= 1:
                continue
            rise[j][i] = max(0.0, grid[j][i] - around(x, y)) * (1 - smooth((r - fade[0]) / (fade[1] - fade[0])))
    peak = max(max(row) for row in rise)
    # The lowest slopes belong to the ground the game already has: below a
    # twentieth of its height (and no less than three metres) the landform
    # is brought down to nothing, so that it has a clear foot.
    toe = max(3.0, peak * 0.05)
    for j in range(N):
        for i in range(N):
            rise[j][i] *= smooth((rise[j][i] - toe * 0.5) / (toe * 1.5))
    # Low ground that stands apart from the landform is left out: a dune,
    # a neighbouring hill. A piece is kept if it reaches an eighth of the
    # landform's height.
    seen = [[False] * N for _ in range(N)]
    for j in range(N):
        for i in range(N):
            if seen[j][i] or rise[j][i] <= 0:
                continue
            piece, stack, high = [], [(i, j)], 0.0
            seen[j][i] = True
            while stack:
                a, b = stack.pop()
                piece.append((a, b))
                high = max(high, rise[b][a])
                for da, db in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    c, d = a + da, b + db
                    if 0 <= c < N and 0 <= d < N and not seen[d][c] and rise[d][c] > 0:
                        seen[d][c] = True
                        stack.append((c, d))
            if high < peak / 8:
                for a, b in piece:
                    rise[b][a] = 0.0
    return zoom, cell, top, peak, rise


def picture(rise, step):
    marks = " .:-=+*#%@"
    peak = max(max(row) for row in rise) or 1
    out = []
    for j in range(0, N, step * 2):
        out.append("".join(marks[min(9, int(math.ceil(rise[j][i] / peak * 9)))] for i in range(0, N, step)))
    return "\n".join(out)


def main(folder, out, only=None):
    os.makedirs(folder, exist_ok=True)
    rows = []
    for name, lat, lon, half, mode in FORMS:
        zoom, cell, top, peak, rise = shape(folder, name, lat, lon, half, mode)
        print("%-13s zoom %d, cell %.0f m, highest ground %.0f m, stands %.0f m above the ground around it"
              % (name, zoom, cell, top, peak))
        if only in (name, "all"):
            print(picture(rise, 2))
        for j in range(N):
            line = bytearray(1 + N * 3)
            for i in range(N):
                v = min(65535, int(round(rise[j][i] * 10)))
                line[1 + i * 3] = v >> 8
                line[2 + i * 3] = v & 255
            rows.append(bytes(line))

    def chunk(kind, body):
        return (struct.pack(">I", len(body)) + kind + body
                + struct.pack(">I", zlib.crc32(kind + body) & 0xffffffff))

    png = (b"\x89PNG\r\n\x1a\n"
           + chunk(b"IHDR", struct.pack(">IIBBBBB", N, N * len(FORMS), 8, 2, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(b"".join(rows), 9))
           + chunk(b"IEND", b""))
    with open(out, "wb") as f:
        f.write(png)
    print("wrote %s, %d bytes" % (out, len(png)))


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
