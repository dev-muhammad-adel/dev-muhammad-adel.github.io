'use client';

import { useEffect, useRef } from 'react';
import { createParticleEngine } from './particleEngine';

type Props = {
  /** Transparent portrait image in /public */
  src: string;
  /** Particle grid columns; leave empty for 260 on desktop, 170 on phones */
  columns?: number;
  /** Area that gets more particles, in 0..1 image coordinates (centre and radii), usually the face */
  focus?: { x: number; y: number; rx: number; ry: number };
  /** Pointer reach, as a share of the picture's half height */
  radius?: number;
  /** Particle colour as RGB 0..1 */
  color?: [number, number, number];
  className?: string;
  alt?: string;
};

const WHITE: [number, number, number] = [1, 1, 1];

/**
 * A portrait drawn from thousands of dots. The dots shimmer, a scan line sweeps down now and then,
 * and a finger or the mouse blows them away; they spring back. Shows the plain image without WebGL.
 * Pass `focus` and `color` as constants (outside the component) so the effect does not restart.
 */
export default function ParticlePortrait({ src, columns, focus, radius = 0.2, color = WHITE, className, alt = 'Mohamed Hussien' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return createParticleEngine(canvas, {
      src, columns, focus, radius, color,
      scanLine: scanRef.current,
      onNoWebGL: () => {
        canvas.style.display = 'none';
        if (imgRef.current) imgRef.current.style.display = 'block';
      },
    });
  }, [src, columns, focus, radius, color]);

  const fill = { position: 'absolute', inset: '3%', width: '94%', height: '94%', objectFit: 'contain' } as const;
  return (
    <div className={className} style={{ position: 'relative' }}>
      <canvas ref={canvasRef} role="img" aria-label={alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'pan-y', display: 'block' }} />
      <div ref={scanRef} aria-hidden="true" style={{ position: 'absolute', left: '-6%', right: '-6%', top: 0, height: 1, opacity: 0, pointerEvents: 'none', background: 'linear-gradient(90deg, transparent, rgba(230,245,200,0.9) 20%, rgba(230,245,200,0.9) 80%, transparent)' }} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={fill} />
      </noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} src={src} alt={alt} style={{ ...fill, display: 'none' }} />
    </div>
  );
}
