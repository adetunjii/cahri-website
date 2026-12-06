import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { BacteriaField, type Point } from './bacteria';

interface Ripple { id: number; left: number; top: number }

const TILT_DEGREES = 10;

export function PetriDish() {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const dishRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<BacteriaField | null>(null);
  const pointer = useRef<Point | null>(null);
  const rippleId = useRef(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  // Simulation loop: sizes the canvas, steps and draws the bacteria.
  useEffect(() => {
    const canvas = canvasRef.current;
    const dish = dishRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !dish || !ctx) return;

    const field = new BacteriaField(ctx);
    fieldRef.current = field;
    const fit = () => {
      field.resize(dish.clientWidth, Math.min(window.devicePixelRatio || 1, 2));
      if (reduced) field.render(0);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(dish);

    let raf = 0;
    if (!reduced) {
      const loop = (t: number) => {
        field.update(pointer.current);
        field.render(t / 1000);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      fieldRef.current = null;
    };
  }, [reduced]);

  const locate = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const size = fieldRef.current?.dimension ?? r.width;
    return {
      local: { x: ((e.clientX - r.left) * size) / r.width, y: ((e.clientY - r.top) * size) / r.height },
      nx: (e.clientX - r.left) / r.width - 0.5,
      ny: (e.clientY - r.top) / r.height - 0.5,
      css: { left: e.clientX - r.left, top: e.clientY - r.top },
    };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const { local, nx, ny } = locate(e);
    pointer.current = local;
    if (!reduced && wrapRef.current) {
      wrapRef.current.style.transform = `perspective(900px) rotateY(${nx * TILT_DEGREES}deg) rotateX(${-ny * TILT_DEGREES}deg)`;
    }
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    onMove(e);
    if (reduced) return;
    const { local, css } = locate(e);
    fieldRef.current?.spawn(local);
    const id = ++rippleId.current;
    setRipples((r) => [...r, { id, ...css }]);
    window.setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 800);
  };

  const onLeave = () => {
    pointer.current = null;
    if (wrapRef.current) wrapRef.current.style.transform = '';
  };

  return (
    <div className="pd" ref={wrapRef}>
      <div className="pd-base" />
      <div className="dish" ref={dishRef} onPointerMove={onMove} onPointerDown={onDown} onPointerLeave={onLeave}>
        <canvas ref={canvasRef} aria-hidden="true" />
        {ripples.map((r) => <span key={r.id} className="rip" style={{ left: r.left, top: r.top }} />)}
      </div>
      <div className="pd-lid" />
    </div>
  );
}
