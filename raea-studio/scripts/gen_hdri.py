"""Generate a warm golden-hour Mughal courtyard equirectangular Radiance .hdr panorama for PBR reflections."""
import math
import os
import struct
import sys

out_path = sys.argv[1] if len(sys.argv) > 1 else "media/golden_courtyard.hdr"
os.makedirs(os.path.dirname(out_path), exist_ok=True)

W, H = 512, 256

def float_to_rgbe(r, g, b):
    v = max(r, g, b)
    if v < 1e-32:
        return b"\x00\x00\x00\x00"
    m, e = math.frexp(v)
    scale = m * 256.0 / v
    return bytes((
        min(255, max(0, int(r * scale))),
        min(255, max(0, int(g * scale))),
        min(255, max(0, int(b * scale))),
        min(255, max(0, e + 128)),
    ))

# Sun direction: warm upper-right-front
sun_theta = math.radians(38)
sun_phi = math.radians(35)
sx = math.cos(sun_phi) * math.cos(sun_theta)
sy = math.sin(sun_phi)
sz = math.cos(sun_phi) * math.sin(sun_theta)

with open(out_path, "wb") as f:
    f.write(b"#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n")
    f.write(f"-Y {H} +X {W}\n".encode("ascii"))
    for y in range(H):
        v = 1.0 - (y + 0.5) / H  # 1 at zenith, 0 at nadir
        elev = (v - 0.5) * math.pi
        cos_e = math.cos(elev)
        sin_e = math.sin(elev)
        row = bytearray()
        for x in range(W):
            u = (x + 0.5) / W
            az = (u - 0.5) * 2.0 * math.pi
            dx = cos_e * math.cos(az)
            dy = sin_e
            dz = cos_e * math.sin(az)

            if dy >= 0.0:
                # Upper hemisphere: warm ivory-gold sky transitioning to soft blush horizon
                h_mix = math.pow(1.0 - min(1.0, dy), 2.4)
                r = 0.85 + 0.65 * h_mix
                g = 0.78 + 0.42 * h_mix
                b = 0.72 + 0.25 * h_mix
            else:
                # Lower hemisphere: warm travertine/rose marble bounce
                g_mix = min(1.0, -dy * 1.5)
                r = 0.72 * (1.0 - 0.35 * g_mix)
                g = 0.60 * (1.0 - 0.38 * g_mix)
                b = 0.54 * (1.0 - 0.40 * g_mix)

            # Golden sun disc & soft atmospheric corona
            dot = max(0.0, dx * sx + dy * sy + dz * sz)
            corona = math.pow(dot, 24.0) * 4.5 + math.pow(dot, 240.0) * 26.0
            r += corona * 1.15
            g += corona * 0.92
            b += corona * 0.58

            # Subtle warm rim bounce on opposite side for crisp gold specular contrast
            rim = math.pow(max(0.0, -dx * 0.7 + dy * 0.2 - dz * 0.6), 12.0) * 1.4
            r += rim * 1.0
            g += rim * 0.82
            b += rim * 0.76

            row.extend(float_to_rgbe(r, g, b))
        f.write(row)

print(f"Wrote {out_path} ({W}x{H})")
