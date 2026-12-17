"""Render Halil Colak's original bouquet into assets for a static website.

Install: python -m pip install numpy pygame-ce pillow
Requires ffmpeg on PATH. Run: python render_bouquet.py
"""
import os
os.environ.setdefault("SDL_VIDEODRIVER", "dummy")
os.environ.setdefault("SDL_AUDIODRIVER", "dummy")
os.environ.setdefault("PYGAME_HIDE_SUPPORT_PROMPT", "1")

from pathlib import Path
import subprocess
import time
import pygame
from PIL import Image
import lily_bouquet as bouquet

ROOT = Path(__file__).resolve().parent
WIDTH, HEIGHT, FPS = 720, 1280, 24


def main():
    pygame.init()
    # The web page supplies the dedication and controls in accessible HTML.
    # Preserve the original flower geometry, shading, intro, and camera motion.
    bouquet.Painter._draw_hud = lambda *args: None
    started = time.monotonic()
    painter = bouquet.Painter(WIDTH, HEIGHT)
    poster = painter.draw(bouquet.INTRO_SECONDS)
    Image.frombytes("RGB", (WIDTH, HEIGHT), pygame.image.tobytes(poster, "RGB")).save(ROOT / "bouquet.webp", quality=92)
    print(f"Poster ready in {time.monotonic() - started:.1f}s", flush=True)
    encoder = subprocess.Popen([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{WIDTH}x{HEIGHT}",
        "-r", str(FPS), "-i", "pipe:0", "-an", "-c:v", "libx264",
        "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(ROOT / "bouquet.mp4")
    ], stdin=subprocess.PIPE)
    try:
        total = round((bouquet.INTRO_SECONDS + bouquet.LOOP_SECONDS) * FPS)
        for frame in range(total):
            surface = painter.draw(frame / FPS)
            encoder.stdin.write(pygame.image.tobytes(surface, "RGB"))
            if frame % FPS == 0:
                print(f"Rendering {frame}/{total} ({time.monotonic() - started:.1f}s)", flush=True)
        encoder.stdin.close()
        if encoder.wait() != 0:
            raise RuntimeError("ffmpeg encoding failed")
    finally:
        painter.scene.pool.shutdown(wait=True)
        pygame.quit()
    print(f"Saved {ROOT / 'bouquet.mp4'}", flush=True)


if __name__ == "__main__":
    main()
