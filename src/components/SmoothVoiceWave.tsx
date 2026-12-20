import React, { useEffect, useRef } from 'react';

interface SmoothVoiceWaveProps {
  muted: boolean;
}

/**
 * Renders the delicate, glowing continuous emerald audio waveform seen in
 * Talk2Stranger's production voice call design (smooth tapered multi-harmonic wave,
 * never chunky equalizer bars).
 */
export const SmoothVoiceWave: React.FC<SmoothVoiceWaveProps> = ({ muted }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const renderWave = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 320;
      const height = 64;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const midY = height / 2;
      const ampScale = muted ? 0.08 : 1;

      const drawStroke = (
        lineWidth: number,
        alpha: number,
        freqMult: number,
        phaseOffset: number,
        blur: number
      ) => {
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, 'rgba(116, 232, 160, 0)');
        grad.addColorStop(0.18, `rgba(116, 232, 160, ${alpha * 0.45})`);
        grad.addColorStop(0.5, `rgba(148, 248, 184, ${alpha})`);
        grad.addColorStop(0.82, `rgba(116, 232, 160, ${alpha * 0.45})`);
        grad.addColorStop(1, 'rgba(116, 232, 160, 0)');

        ctx.beginPath();
        for (let x = 0; x <= width; x += 1.5) {
          const norm = x / width;
          // Smooth bell-curve envelope tapering cleanly to zero at both edges
          const envelope = Math.pow(Math.sin(norm * Math.PI), 2.4);
          const wave =
            Math.sin(norm * 24 * freqMult + phase + phaseOffset) * 14 +
            Math.sin(norm * 46 * freqMult - phase * 1.35 + phaseOffset) * 8.5 +
            Math.cos(norm * 13 * freqMult + phase * 0.7) * 5;
          const y = midY + wave * envelope * ampScale;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(84, 228, 138, 0.75)';
        ctx.shadowBlur = blur;
        ctx.stroke();
      };

      // Soft ambient secondary harmonic
      drawStroke(1.2, 0.38, 0.85, 1.4, 8);
      // Primary crisp luminous emerald vocal line
      drawStroke(2.1, 0.96, 1.0, 0, 12);

      ctx.restore();

      phase += muted ? 0.012 : 0.065;
      rafId = window.requestAnimationFrame(renderWave);
    };

    rafId = window.requestAnimationFrame(renderWave);
    return () => window.cancelAnimationFrame(rafId);
  }, [muted]);

  return (
    <div
      className="smooth-wave-wrap"
      aria-label={muted ? 'Microphone muted' : 'Live voice audio waveform'}
    >
      <canvas ref={canvasRef} className="smooth-wave-canvas" />
    </div>
  );
};
