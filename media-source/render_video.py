#!/usr/bin/env python3
"""Build the original Intech walkthrough from its HTML and source images.

Requirements: Python 3.10+, Playwright, FFmpeg with libx264, and Chromium.
Run from any folder:
  python media-source/render_video.py --browser /path/to/chromium
Use --stills-only to review scenes before encoding. No network access is needed.
The source screenshots are displayed unchanged inside bounded CSS crops.
"""
import argparse
import json
import mimetypes
import os
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://intech-video.test'


def timestamp(seconds):
    millis = int(round(seconds * 1000))
    return f'{millis//3600000:02d}:{millis//60000%60:02d}:{millis//1000%60:02d}.{millis%1000:03d}'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', default=os.environ.get('INTECH_CHROMIUM'))
    parser.add_argument('--ffmpeg', default='ffmpeg')
    parser.add_argument('--stills-only', action='store_true')
    parser.add_argument('--review-dir', type=Path, default=ROOT.parent / 'video-review')
    parser.add_argument('--fps', type=int, default=12)
    args = parser.parse_args()
    storyboard = json.loads((ROOT / 'media-source/walkthrough.json').read_text())
    media = ROOT / 'assets/media'
    media.mkdir(parents=True, exist_ok=True)
    args.review_dir.mkdir(parents=True, exist_ok=True)
    captions = ['WEBVTT', '']
    for scene in storyboard['scenes']:
        captions += [scene['id'], f"{timestamp(scene['startSeconds'])} --> {timestamp(scene['endSeconds'])}",
                     scene['heading'] + '.', scene['caption'], '']
    (media / 'intech-whatsapp-walkthrough.vtt').write_text('\n'.join(captions), encoding='utf-8')

    def handle(route):
        url = urlsplit(route.request.url)
        path = (ROOT / unquote(url.path).lstrip('/')).resolve()
        if url.netloc != 'intech-video.test' or not path.is_relative_to(ROOT) or not path.is_file():
            route.fulfill(status=404, body='Not found')
            return
        route.fulfill(body=path.read_bytes(), content_type=mimetypes.guess_type(str(path))[0] or 'application/octet-stream')

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.browser, headless=True)
        context = browser.new_context(viewport={'width':1280,'height':720}, device_scale_factor=1, reduced_motion='reduce')
        context.route('**/*', handle)
        page = context.new_page()
        page.goto(ORIGIN + '/media-source/walkthrough.html')
        page.evaluate('window.ready')
        page.screenshot(path=str(media/'intech-whatsapp-poster.jpg'), type='jpeg', quality=94)
        for scene in storyboard['scenes']:
            page.evaluate('window.renderAt', scene['startSeconds'] + 1)
            page.screenshot(path=str(args.review_dir/f"{scene['number']:02d}-{scene['id']}.png"))
        page.evaluate('window.renderAt', 34)
        page.screenshot(path=str(args.review_dir/'05b-next.png'))
        if not args.stills_only:
            output = media / 'intech-whatsapp-walkthrough.mp4'
            pending = args.review_dir / 'intech-whatsapp-walkthrough-pending.mp4'
            log_path = args.review_dir / 'ffmpeg.log'
            cmd=[args.ffmpeg,'-y','-hide_banner','-loglevel','warning','-f','image2pipe','-vcodec','mjpeg',
                 '-framerate',str(args.fps),'-i','pipe:0','-an','-c:v','libx264','-preset','medium','-crf','21',
                 '-profile:v','main','-level','3.1','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-pix_fmt','yuv420p','-color_range','tv','-r','24','-g','48',
                 '-movflags','+faststart','-metadata','title=Intech WhatsApp template walkthrough',
                 '-metadata','comment=Original Intech silent instructional sequence using public reference screenshots. Not a live screen recording.',str(pending)]
            with log_path.open('wb') as log:
                proc=subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=log)
                try:
                    count=round(storyboard['durationSeconds']*args.fps)
                    for frame in range(count):
                        page.evaluate('window.renderAt',frame/args.fps)
                        proc.stdin.write(page.screenshot(type='jpeg',quality=94))
                        if frame % (args.fps*10)==0:
                            print(f'Rendered {frame/args.fps:.0f}/{storyboard["durationSeconds"]} seconds',flush=True)
                    proc.stdin.close()
                    status=proc.wait(timeout=120)
                    if status:
                        raise RuntimeError(f'FFmpeg failed ({status}); see {log_path}')
                except BaseException:
                    proc.kill()
                    proc.wait()
                    raise
            os.replace(pending, output)
            print(f'Created {output.name}: {output.stat().st_size:,} bytes',flush=True)
        browser.close()
    print(f'Review scenes: {args.review_dir}',flush=True)


if __name__ == '__main__':
    main()
