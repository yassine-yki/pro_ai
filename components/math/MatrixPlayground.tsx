"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Matrix = [number, number, number, number];
const inputVector = { x: 2, y: 1 };

const presets: { label: string; value: Matrix }[] = [
  { label: "Identity", value: [1, 0, 0, 1] },
  { label: "Stretch", value: [1.7, 0, 0, 0.65] },
  { label: "Shear", value: [1, 0.8, 0, 1] },
  { label: "Rotate", value: [0.71, -0.71, 0.71, 0.71] },
  { label: "Reflect", value: [-1, 0, 0, 1] },
];

function drawArrow(
  context: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  x: number,
  y: number,
  color: string
) {
  const angle = Math.atan2(y - originY, x - originX);
  context.strokeStyle = color;
  context.fillStyle = color;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(originX, originY);
  context.lineTo(x, y);
  context.stroke();
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x - 10 * Math.cos(angle - Math.PI / 6), y - 10 * Math.sin(angle - Math.PI / 6));
  context.lineTo(x - 10 * Math.cos(angle + Math.PI / 6), y - 10 * Math.sin(angle + Math.PI / 6));
  context.closePath();
  context.fill();
}

export function MatrixPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [matrix, setMatrix] = useState<Matrix>([1, 0.8, 0, 1]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const context = canvas.getContext("2d");
    if (!context) return;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const width = rect.width;
    const height = rect.height;
    const originX = width / 2;
    const originY = height / 2;
    const scale = 42;
    const border =
      getComputedStyle(document.documentElement).getPropertyValue("--border").trim() ||
      "#dedfd8";
    const text =
      getComputedStyle(document.documentElement).getPropertyValue("--text-secondary").trim() ||
      "#62675f";
    const [a, b, c, d] = matrix;

    context.clearRect(0, 0, width, height);

    context.strokeStyle = border;
    context.lineWidth = 1;
    for (let value = -6; value <= 6; value += 1) {
      context.beginPath();
      context.moveTo(originX - 6 * scale, originY - value * scale);
      context.lineTo(originX + 6 * scale, originY - value * scale);
      context.stroke();
      context.beginPath();
      context.moveTo(originX + value * scale, originY - 4 * scale);
      context.lineTo(originX + value * scale, originY + 4 * scale);
      context.stroke();
    }

    function project(x: number, y: number) {
      return {
        x: originX + (a * x + b * y) * scale,
        y: originY - (c * x + d * y) * scale,
      };
    }

    context.save();
    context.strokeStyle = "#3c52d9";
    context.globalAlpha = 0.5;
    context.lineWidth = 1.5;
    for (let value = -5; value <= 5; value += 1) {
      const horizontalStart = project(-6, value);
      const horizontalEnd = project(6, value);
      context.beginPath();
      context.moveTo(horizontalStart.x, horizontalStart.y);
      context.lineTo(horizontalEnd.x, horizontalEnd.y);
      context.stroke();

      const verticalStart = project(value, -5);
      const verticalEnd = project(value, 5);
      context.beginPath();
      context.moveTo(verticalStart.x, verticalStart.y);
      context.lineTo(verticalEnd.x, verticalEnd.y);
      context.stroke();
    }
    context.restore();

    context.strokeStyle = text;
    context.globalAlpha = 0.6;
    context.beginPath();
    context.moveTo(0, originY);
    context.lineTo(width, originY);
    context.moveTo(originX, 0);
    context.lineTo(originX, height);
    context.stroke();
    context.globalAlpha = 1;

    const inputEnd = {
      x: originX + inputVector.x * scale,
      y: originY - inputVector.y * scale,
    };
    const output = project(inputVector.x, inputVector.y);
    drawArrow(context, originX, originY, inputEnd.x, inputEnd.y, text);
    drawArrow(context, originX, originY, output.x, output.y, "#3c52d9");
  }, [matrix]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  const [a, b, c, d] = matrix;
  const output = {
    x: a * inputVector.x + b * inputVector.y,
    y: c * inputVector.x + d * inputVector.y,
  };

  return (
    <div className="overflow-hidden rounded-[22px] border border-border bg-surface">
      <div className="border-b border-border p-5">
        <div className="eyebrow mb-1">Interactive diagram</div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold">Transform the plane</h3>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setMatrix(preset.value)}
                className="pill"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="h-[340px] w-full bg-bg"
        aria-label={`Matrix transforms vector (2, 1) to (${output.x.toFixed(2)}, ${output.y.toFixed(2)})`}
      />
      <div className="grid gap-5 border-t border-border p-5 md:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {matrix.map((value, index) => (
            <label key={index} className="text-xs font-semibold text-text-secondary">
              {["a", "b", "c", "d"][index]} = {value.toFixed(2)}
              <input
                type="range"
                min="-2"
                max="2"
                step="0.05"
                value={value}
                onChange={(event) =>
                  setMatrix((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index ? Number(event.target.value) : item
                    ) as Matrix
                  )
                }
                className="mt-2 w-full accent-accent"
              />
            </label>
          ))}
        </div>
        <div className="rounded-xl bg-accent-soft px-5 py-3 text-center">
          <div className="text-[10px] uppercase tracking-wider text-accent">
            output for x = (2, 1)
          </div>
          <div className="mt-1 font-bold text-accent">
            ({output.x.toFixed(2)}, {output.y.toFixed(2)})
          </div>
        </div>
      </div>
    </div>
  );
}
