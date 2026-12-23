import { useEffect, useRef } from 'react';

export default function WavingCat({
  src = '/cat-wash.mp4',
  tolerance = 8,
  className = '',
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const workCanvasRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const outCanvas = canvasRef.current;
    if (!video || !outCanvas) return;

    const outCtx = outCanvas.getContext('2d', { willReadFrequently: true });
    if (!outCtx) return;

    if (!workCanvasRef.current) {
      workCanvasRef.current = document.createElement('canvas');
    }
    const workCanvas = workCanvasRef.current;
    const workCtx = workCanvas.getContext('2d', { willReadFrequently: true });
    if (!workCtx) return;

    let rafId;

    const isBgCandidate = (r, g, b, refR, refG, refB) => {
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      // Tighter neutrality + brightness guard so head fur/shading stays opaque
      if (minC < 236 || maxC - minC > 10) return false;

      const maxDiff = Math.max(
        Math.abs(r - refR),
        Math.abs(g - refG),
        Math.abs(b - refB)
      );
      return maxDiff <= tolerance;
    };

    const drawFrame = () => {
      if (video.readyState >= 2 && video.videoWidth && video.videoHeight) {
        const vw = video.videoWidth;
        const vh = video.videoHeight;

        const sx = Math.floor(vw * 0.21);
        const sy = Math.floor(vh * 0.09);
        const sw = Math.floor(vw * 0.58);
        const sh = Math.floor(vh * 0.78);

        if (outCanvas.width !== sw || outCanvas.height !== sh) {
          outCanvas.width = sw;
          outCanvas.height = sh;
          workCanvas.width = sw;
          workCanvas.height = sh;
        }

        workCtx.clearRect(0, 0, sw, sh);
        workCtx.drawImage(video, sx, sy, sw, sh, 0, 0, sw, sh);

        // Wipe the bottom 3px strip where the source video's horizontal line sits
        workCtx.clearRect(0, sh - 3, sw, 3);

        const img = workCtx.getImageData(0, 0, sw, sh);
        const data = img.data;
        const total = sw * sh;
        const visited = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        // Sample top corners only (bottom edge can contain the stray line)
        const cornerCoords = [
          [0, 0],
          [sw - 1, 0],
        ];
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let count = 0;
        for (const [cx, cy] of cornerCoords) {
          const c = (cy * sw + cx) * 4;
          const minC = Math.min(data[c], data[c + 1], data[c + 2]);
          const maxC = Math.max(data[c], data[c + 1], data[c + 2]);
          if (minC > 235 && maxC - minC <= 12) {
            sumR += data[c];
            sumG += data[c + 1];
            sumB += data[c + 2];
            count++;
          }
        }
        const refR = count ? Math.round(sumR / count) : 252;
        const refG = count ? Math.round(sumG / count) : 252;
        const refB = count ? Math.round(sumB / count) : 252;

        const pushIfBg = (x, y) => {
          if (x < 0 || y < 0 || x >= sw || y >= sh) return;
          const idx = y * sw + x;
          if (visited[idx]) return;
          const p = idx * 4;
          if (isBgCandidate(data[p], data[p + 1], data[p + 2], refR, refG, refB)) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < sw; x++) {
          pushIfBg(x, 0);
          pushIfBg(x, sh - 4);
        }
        for (let y = 0; y < sh - 3; y++) {
          pushIfBg(0, y);
          pushIfBg(sw - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          data[idx * 4 + 3] = 0;

          const x = idx % sw;
          const y = (idx - x) / sw;
          pushIfBg(x + 1, y);
          pushIfBg(x - 1, y);
          pushIfBg(x, y + 1);
          pushIfBg(x, y - 1);
        }

        outCtx.putImageData(img, 0, 0);
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const start = () => {
      video.play().catch(() => {});
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(drawFrame);
    };

    video.addEventListener('loadeddata', start);
    start();

    return () => {
      video.removeEventListener('loadeddata', start);
      cancelAnimationFrame(rafId);
    };
  }, [src, tolerance]);

  return (
    <div className={`relative flex select-none items-center justify-center ${className}`}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="hidden"
      />
      <canvas
        ref={canvasRef}
        aria-label="Cute white pixel cat washing its face"
        style={{ imageRendering: 'pixelated' }}
        className="relative z-10 h-72 w-72 object-contain drop-shadow-[0_10px_18px_rgba(106,9,32,0.16)] sm:h-80 sm:w-80 md:h-[26rem] md:w-[26rem]"
      />
    </div>
  );
}