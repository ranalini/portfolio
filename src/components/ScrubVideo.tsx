import { useEffect, useRef } from 'react';

const VIDEO_SRC = '/assets/aistudio/gemini_generated_video_da3f8750_eae94de6.mp4';
const EYE_SCLERA_SRC = '/assets/aistudio/eye_sclera_mask.png';
const EYE_FG_SRC = '/assets/aistudio/eye_fg_mask.png';

const SENSITIVITY = 0.8;
const VIDEO_W = 1280;
const VIDEO_H = 720;
const MASK_X0 = 536;
const MASK_Y0 = 168;
const MASK_W = 244;
const MASK_H = 56;

function drawPixelIris(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number
) {
  const step = 2;
  const xStart = Math.floor(cx - rx - 2);
  const xEnd = Math.ceil(cx + rx + 2);
  const yStart = Math.floor(cy - ry - 2);
  const yEnd = Math.ceil(cy + ry + 2);

  for (let y = yStart; y <= yEnd; y += step) {
    for (let x = xStart; x <= xEnd; x += step) {
      const bx = x + step * 0.5 - cx;
      const by = y + step * 0.5 - cy;
      const dist = (bx / rx) ** 2 + (by / ry) ** 2;
      if (dist > 1) continue;

      const pupilDist = (bx / (rx * 0.46)) ** 2 + (by / (ry * 0.48)) ** 2;
      const isCatchlight =
        bx >= -rx * 0.52 &&
        bx <= -rx * 0.12 &&
        by >= -ry * 0.56 &&
        by <= -ry * 0.12;

      if (isCatchlight) {
        ctx.fillStyle = '#f6f3ee';
      } else if (pupilDist <= 1) {
        ctx.fillStyle = '#2c160d';
      } else if (dist > 0.72) {
        ctx.fillStyle = '#4a2b1c';
      } else {
        ctx.fillStyle = '#68412d';
      }

      ctx.fillRect(x, y, step, step);
    }
  }
}

export function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  const cursorRef = useRef<{ x: number; y: number } | null>(null);
  const gazeRef = useRef<{ nx: number; ny: number }>({ nx: 0, ny: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      cursorRef.current = { x: event.clientX, y: event.clientY };

      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }

      const currentX = event.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      if (delta === 0) {
        return;
      }

      const timeOffset =
        (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + timeOffset)
      );

      if (
        !isSeekingRef.current &&
        Math.abs(video.currentTime - targetTimeRef.current) > 0.001
      ) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
      cursorRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mainCtx = canvas.getContext('2d');
    if (!mainCtx) return;

    const buffer = document.createElement('canvas');
    buffer.width = MASK_W;
    buffer.height = MASK_H;
    const bufCtx = buffer.getContext('2d');
    if (!bufCtx) return;

    const scleraImg = new Image();
    const fgImg = new Image();
    let loadedCount = 0;
    const onAssetLoad = () => {
      loadedCount += 1;
    };
    scleraImg.onload = onAssetLoad;
    fgImg.onload = onAssetLoad;
    scleraImg.src = EYE_SCLERA_SRC;
    fgImg.src = EYE_FG_SRC;

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);

    let rafId = 0;

    const renderFrame = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (loadedCount >= 2) {
        const scale = Math.max(vw / VIDEO_W, vh / VIDEO_H);
        const renderedW = VIDEO_W * scale;
        const renderedH = VIDEO_H * scale;
        const offsetX = (vw - renderedW) * 0.7;
        const offsetY = (vh - renderedH) * 0.5;

        const eyeScreenX = offsetX + 668 * scale;
        const eyeScreenY = offsetY + 194 * scale;

        let targetNx = 0;
        let targetNy = 0;
        if (cursorRef.current) {
          const dx = cursorRef.current.x - eyeScreenX;
          const dy = cursorRef.current.y - eyeScreenY;
          targetNx = Math.max(-1, Math.min(1, dx / (vw * 0.32)));
          targetNy = Math.max(-1, Math.min(1, dy / (vh * 0.32)));
        }

        gazeRef.current.nx += (targetNx - gazeRef.current.nx) * 0.18;
        gazeRef.current.ny += (targetNy - gazeRef.current.ny) * 0.18;

        const nx = gazeRef.current.nx;
        const ny = gazeRef.current.ny;

        // Render eye layer into 244x56 pixel-art buffer
        bufCtx.clearRect(0, 0, MASK_W, MASK_H);
        bufCtx.globalCompositeOperation = 'source-over';
        bufCtx.drawImage(scleraImg, 0, 0);

        bufCtx.globalCompositeOperation = 'source-atop';
        const leftCx = Math.round(52 + nx * 21);
        const leftCy = Math.round(31 + ny * 4.5);
        const rightCx = Math.round(199 + nx * 13);
        const rightCy = Math.round(22 + ny * 4);

        drawPixelIris(bufCtx, leftCx, leftCy, 17, 11);
        drawPixelIris(bufCtx, rightCx, rightCy, 14, 10);

        bufCtx.globalCompositeOperation = 'source-over';
        bufCtx.drawImage(fgImg, 0, 0);

        // Draw buffer aligned to exact video transform
        mainCtx.clearRect(0, 0, vw, vh);
        mainCtx.imageSmoothingEnabled = false;
        mainCtx.drawImage(
          buffer,
          offsetX + MASK_X0 * scale,
          offsetY + MASK_Y0 * scale,
          MASK_W * scale,
          MASK_H * scale
        );
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncCanvasSize);
    };
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) {
      targetTimeRef.current = video.currentTime || 0;
    }
  };

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.01) {
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onSeeked={handleSeeked}
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full object-cover object-[70%_center] pointer-events-none"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-gradient-to-r from-black/55 via-black/35 to-black/25 pointer-events-none"
      />
    </>
  );
}
