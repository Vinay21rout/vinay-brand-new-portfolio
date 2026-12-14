import { useEffect, useRef, useState } from 'react';

interface PixelResolveImageProps {
  src: string;
  alt: string;
}

/**
 * Renders an image starting as chunky pixelated blocks on a canvas and
 * stepping down to crisp resolution — inspired by idk.social's .ph-r effect.
 */
export function PixelResolveImage({ src, alt }: PixelResolveImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [resolved, setResolved] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setResolved(false);
    setImgError(false);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    let timerIds: number[] = [];
    let cancelled = false;

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) {
        setResolved(true);
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setResolved(true);
        return;
      }

      const steps = [10, 18, 32, 64];
      steps.forEach((grid, index) => {
        const id = window.setTimeout(() => {
          if (cancelled || !canvasRef.current) return;
          canvas.width = grid;
          canvas.height = Math.round((grid * 3) / 4);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          if (index === steps.length - 1) {
            window.setTimeout(() => {
              if (!cancelled) setResolved(true);
            }, 140);
          }
        }, index * 140);
        timerIds.push(id);
      });
    };

    img.onerror = () => {
      if (!cancelled) {
        setImgError(true);
        setResolved(true);
      }
    };

    return () => {
      cancelled = true;
      timerIds.forEach((id) => window.clearTimeout(id));
    };
  }, [src, runKey]);

  return (
    <div className="pixel-frame-wrap">
      {!imgError ? (
        <>
          <img
            src={src}
            alt={alt}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: resolved ? 1 : 0,
              transition: 'opacity 0.16s steps(2)',
            }}
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              imageRendering: 'pixelated',
              opacity: resolved ? 0 : 1,
              pointerEvents: 'none',
            }}
          />
        </>
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#141414',
            color: '#A6FF00',
            fontFamily: 'var(--f-hero)',
            fontSize: '3.2rem',
          }}
        >
          VKR_AI
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: '0.72rem', color: '#F7F5EF' }}>
            @Vinay21rout
          </span>
        </div>
      )}

      <button
        type="button"
        className="pixel-resolve-btn"
        onClick={() => setRunKey((k) => k + 1)}
        title="Replay pixel-resolve animation"
      >
        {resolved ? '↻ Pixelize' : 'Resolving...'}
      </button>
    </div>
  );
}
