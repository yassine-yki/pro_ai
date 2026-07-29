"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const ACCENT = "#3c52d9";
const SECONDARY = "#059669";

function css(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  return (
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
    fallback
  );
}

function setupCanvas(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(rect.width * ratio));
  canvas.height = Math.max(1, Math.round(rect.height * ratio));
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { context, width: rect.width, height: rect.height };
}

function drawArrow(
  context: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  width = 3
) {
  const angle = Math.atan2(toY - fromY, toX - fromX);
  context.strokeStyle = color;
  context.fillStyle = color;
  context.lineWidth = width;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(fromX, fromY);
  context.lineTo(toX, toY);
  context.stroke();
  context.beginPath();
  context.moveTo(toX, toY);
  context.lineTo(
    toX - 11 * Math.cos(angle - Math.PI / 6),
    toY - 11 * Math.sin(angle - Math.PI / 6)
  );
  context.lineTo(
    toX - 11 * Math.cos(angle + Math.PI / 6),
    toY - 11 * Math.sin(angle + Math.PI / 6)
  );
  context.closePath();
  context.fill();
}

function drawGrid(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  scale: number
) {
  const border = css("--border", "#dedfd8");
  const text = css("--text-secondary", "#62675f");
  const originX = width / 2;
  const originY = height / 2;

  context.clearRect(0, 0, width, height);
  context.strokeStyle = border;
  context.lineWidth = 1;

  for (let x = originX % scale; x < width; x += scale) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = originY % scale; y < height; y += scale) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  context.strokeStyle = text;
  context.globalAlpha = 0.55;
  context.beginPath();
  context.moveTo(0, originY);
  context.lineTo(width, originY);
  context.moveTo(originX, 0);
  context.lineTo(originX, height);
  context.stroke();
  context.globalAlpha = 1;

  return { originX, originY };
}

export function VectorPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [vector, setVector] = useState({ x: 3, y: 2 });
  const [dragging, setDragging] = useState(false);
  const scale = 42;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prepared = setupCanvas(canvas);
    if (!prepared) return;
    const { context, width, height } = prepared;
    const { originX, originY } = drawGrid(context, width, height, scale);
    const endX = originX + vector.x * scale;
    const endY = originY - vector.y * scale;

    context.save();
    context.strokeStyle = ACCENT;
    context.globalAlpha = 0.35;
    context.setLineDash([5, 5]);
    context.beginPath();
    context.moveTo(endX, originY);
    context.lineTo(endX, endY);
    context.moveTo(originX, endY);
    context.lineTo(endX, endY);
    context.stroke();
    context.restore();

    drawArrow(context, originX, originY, endX, endY, ACCENT, 4);

    context.fillStyle = css("--surface", "#fff");
    context.strokeStyle = ACCENT;
    context.lineWidth = 3;
    context.beginPath();
    context.arc(endX, endY, 8, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }, [vector]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  function updateFromPointer(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(-5, Math.min(5, (event.clientX - rect.left - rect.width / 2) / scale));
    const y = Math.max(-3.5, Math.min(3.5, -(event.clientY - rect.top - rect.height / 2) / scale));
    setVector({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  }

  const magnitude = Math.hypot(vector.x, vector.y);
  const angle = (Math.atan2(vector.y, vector.x) * 180) / Math.PI;

  return (
    <div className="overflow-hidden rounded-[22px] border border-border bg-surface">
      <div className="border-b border-border p-5">
        <div className="eyebrow mb-1">Interactive diagram</div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold">Drag the vector</h3>
          <span className="text-xs text-text-secondary">
            Grab the arrowhead or use the controls
          </span>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="h-[310px] w-full touch-none cursor-crosshair bg-bg"
        aria-label={`Vector (${vector.x}, ${vector.y}) on a coordinate plane`}
        onPointerDown={(event) => {
          setDragging(true);
          event.currentTarget.setPointerCapture(event.pointerId);
          updateFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (dragging) updateFromPointer(event);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      />
      <div className="grid gap-5 border-t border-border p-5 sm:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-2 gap-4">
          <label className="text-xs font-semibold text-text-secondary">
            x component: {vector.x}
            <input
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={vector.x}
              onChange={(event) =>
                setVector((current) => ({
                  ...current,
                  x: Number(event.target.value),
                }))
              }
              className="mt-2 w-full accent-accent"
            />
          </label>
          <label className="text-xs font-semibold text-text-secondary">
            y component: {vector.y}
            <input
              type="range"
              min="-3.5"
              max="3.5"
              step="0.1"
              value={vector.y}
              onChange={(event) =>
                setVector((current) => ({
                  ...current,
                  y: Number(event.target.value),
                }))
              }
              className="mt-2 w-full accent-accent"
            />
          </label>
        </div>
        <div className="flex gap-2 text-center">
          <div className="rounded-xl bg-surface-soft px-4 py-2">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary">length</div>
            <div className="font-bold">{magnitude.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-surface-soft px-4 py-2">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary">angle</div>
            <div className="font-bold">{angle.toFixed(1)}°</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DotProductPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(45);
  const scale = 46;
  const radians = (angle * Math.PI) / 180;
  const dot = 9 * Math.cos(radians);
  const similarity = Math.cos(radians);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prepared = setupCanvas(canvas);
    if (!prepared) return;
    const { context, width, height } = prepared;
    const { originX, originY } = drawGrid(context, width, height, scale);
    const length = 3 * scale;
    const vX = originX + length * Math.cos(radians);
    const vY = originY - length * Math.sin(radians);

    context.fillStyle = `${ACCENT}1f`;
    context.beginPath();
    context.moveTo(originX, originY);
    context.arc(originX, originY, 52, -radians, 0);
    context.closePath();
    context.fill();

    drawArrow(context, originX, originY, originX + length, originY, ACCENT, 4);
    drawArrow(context, originX, originY, vX, vY, SECONDARY, 4);
  }, [radians]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  const meaning =
    similarity > 0.7
      ? "Strongly aligned"
      : similarity > 0.15
        ? "Somewhat aligned"
        : similarity > -0.15
          ? "Nearly unrelated"
          : similarity > -0.7
            ? "Somewhat opposed"
            : "Strongly opposed";

  return (
    <div className="overflow-hidden rounded-[22px] border border-border bg-surface">
      <div className="border-b border-border p-5">
        <div className="eyebrow mb-1">Interactive diagram</div>
        <h3 className="text-lg font-bold">Turn one vector</h3>
      </div>
      <canvas
        ref={canvasRef}
        className="h-[300px] w-full bg-bg"
        aria-label={`Two vectors separated by ${angle} degrees`}
      />
      <div className="border-t border-border p-5">
        <label className="block text-xs font-semibold text-text-secondary">
          Angle between vectors: {angle}°
          <input
            type="range"
            min="0"
            max="180"
            value={angle}
            onChange={(event) => setAngle(Number(event.target.value))}
            className="mt-3 w-full accent-accent"
          />
        </label>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-surface-soft p-3">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary">u · v</div>
            <div className="font-bold">{dot.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-surface-soft p-3">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary">cosine</div>
            <div className="font-bold">{similarity.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-accent-soft p-3">
            <div className="text-[10px] uppercase tracking-wider text-accent">meaning</div>
            <div className="text-xs font-bold text-accent">{meaning}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
