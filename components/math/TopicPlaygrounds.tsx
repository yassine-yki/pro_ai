"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, StepForward } from "lucide-react";

const ACCENT = "#3c52d9";
const GREEN = "#059669";
const AMBER = "#d97706";

function css(name: string, fallback: string) {
  return (
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
    fallback
  );
}

function prepareCanvas(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.round(rect.width * ratio));
  canvas.height = Math.max(1, Math.round(rect.height * ratio));
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, rect.width, rect.height);
  return { context, width: rect.width, height: rect.height };
}

function drawAxes(
  context: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  const border = css("--border", "#dedfd8");
  const text = css("--text-secondary", "#62675f");
  context.strokeStyle = border;
  context.lineWidth = 1;
  for (let x = 0; x <= width; x += 42) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 0; y <= height; y += 42) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  context.strokeStyle = text;
  context.globalAlpha = 0.55;
  context.beginPath();
  context.moveTo(0, height / 2);
  context.lineTo(width, height / 2);
  context.moveTo(width / 2, 0);
  context.lineTo(width / 2, height);
  context.stroke();
  context.globalAlpha = 1;
}

function DiagramFrame({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-border bg-surface">
      <div className="border-b border-border p-5">
        <div className="eyebrow mb-1">{eyebrow}</div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold">{title}</h3>
          <span className="text-xs text-text-secondary">{description}</span>
        </div>
      </div>
      {children}
    </div>
  );
}

export function DerivativePlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [x, setX] = useState(1);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prepared = prepareCanvas(canvas);
    if (!prepared) return;
    const { context, width, height } = prepared;
    drawAxes(context, width, height);

    const scaleX = width / 7;
    const scaleY = height / 12;
    const toCanvas = (px: number, py: number) => ({
      x: width / 2 + px * scaleX,
      y: height * 0.78 - py * scaleY,
    });

    context.strokeStyle = ACCENT;
    context.lineWidth = 3;
    context.beginPath();
    for (let px = -3.3; px <= 3.3; px += 0.04) {
      const point = toCanvas(px, px * px);
      if (px === -3.3) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.stroke();

    const point = toCanvas(x, x * x);
    const slope = 2 * x;
    const leftX = -3.2;
    const rightX = 3.2;
    const left = toCanvas(leftX, x * x + slope * (leftX - x));
    const right = toCanvas(rightX, x * x + slope * (rightX - x));
    context.strokeStyle = GREEN;
    context.lineWidth = 2.5;
    context.beginPath();
    context.moveTo(left.x, left.y);
    context.lineTo(right.x, right.y);
    context.stroke();
    context.fillStyle = GREEN;
    context.beginPath();
    context.arc(point.x, point.y, 7, 0, Math.PI * 2);
    context.fill();
  }, [x]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  return (
    <DiagramFrame
      eyebrow="Interactive diagram"
      title="Move the tangent"
      description="The green line is the local rate of change"
    >
      <canvas
        ref={canvasRef}
        className="h-[320px] w-full bg-bg"
        aria-label={`Tangent to x squared at x equals ${x}`}
      />
      <div className="grid gap-5 border-t border-border p-5 sm:grid-cols-[1fr_auto]">
        <label className="text-xs font-semibold text-text-secondary">
          Point on f(x) = x²: x = {x.toFixed(1)}
          <input
            type="range"
            min="-2.5"
            max="2.5"
            step="0.1"
            value={x}
            onChange={(event) => setX(Number(event.target.value))}
            className="mt-3 w-full accent-accent"
          />
        </label>
        <div className="flex gap-2 text-center">
          <div className="rounded-xl bg-surface-soft px-4 py-2">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary">
              f(x)
            </div>
            <div className="font-bold">{(x * x).toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-accent-soft px-4 py-2">
            <div className="text-[10px] uppercase tracking-wider text-accent">
              f′(x)
            </div>
            <div className="font-bold text-accent">{(2 * x).toFixed(2)}</div>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

export function BayesPlayground() {
  const [prevalence, setPrevalence] = useState(10);
  const [sensitivity, setSensitivity] = useState(90);
  const [falsePositive, setFalsePositive] = useState(10);
  const truePositive = (prevalence / 100) * (sensitivity / 100);
  const falseAlarm =
    (1 - prevalence / 100) * (falsePositive / 100);
  const posterior =
    truePositive + falseAlarm === 0
      ? 0
      : (truePositive / (truePositive + falseAlarm)) * 100;

  return (
    <DiagramFrame
      eyebrow="Interactive diagram"
      title="Update a belief with evidence"
      description="Imagine 1,000 cases"
    >
      <div className="space-y-5 bg-bg p-5 sm:p-6">
        {[
          ["Prior prevalence", prevalence, setPrevalence],
          ["True-positive rate", sensitivity, setSensitivity],
          ["False-positive rate", falsePositive, setFalsePositive],
        ].map(([label, value, setter]) => (
          <label
            key={label as string}
            className="block text-xs font-semibold text-text-secondary"
          >
            {label as string}: {value as number}%
            <input
              type="range"
              min="1"
              max="99"
              value={value as number}
              onChange={(event) =>
                (setter as (value: number) => void)(Number(event.target.value))
              }
              className="mt-2 w-full accent-accent"
            />
          </label>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 border-t border-border p-5 text-center">
        <div className="rounded-xl bg-intermediate/10 p-3">
          <div className="text-[10px] uppercase tracking-wider text-text-secondary">
            true positives
          </div>
          <div className="font-bold text-intermediate">
            {(truePositive * 1000).toFixed(0)}
          </div>
        </div>
        <div className="rounded-xl bg-advanced/10 p-3">
          <div className="text-[10px] uppercase tracking-wider text-text-secondary">
            false alarms
          </div>
          <div className="font-bold text-advanced">
            {(falseAlarm * 1000).toFixed(0)}
          </div>
        </div>
        <div className="rounded-xl bg-accent-soft p-3">
          <div className="text-[10px] uppercase tracking-wider text-accent">
            P(cause | +)
          </div>
          <div className="font-bold text-accent">{posterior.toFixed(1)}%</div>
        </div>
      </div>
    </DiagramFrame>
  );
}

export function GradientDescentPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rate, setRate] = useState(0.2);
  const [points, setPoints] = useState<number[]>([4]);
  const current = points[points.length - 1];

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prepared = prepareCanvas(canvas);
    if (!prepared) return;
    const { context, width, height } = prepared;
    drawAxes(context, width, height);
    const toCanvas = (px: number, py: number) => ({
      x: width / 2 + (px / 5) * (width * 0.44),
      y: height * 0.84 - (py / 25) * (height * 0.72),
    });

    context.strokeStyle = ACCENT;
    context.lineWidth = 3;
    context.beginPath();
    for (let px = -5; px <= 5; px += 0.05) {
      const point = toCanvas(px, px * px);
      if (px === -5) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.stroke();

    context.strokeStyle = AMBER;
    context.lineWidth = 2;
    context.beginPath();
    points.forEach((px, index) => {
      const point = toCanvas(px, px * px);
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    });
    context.stroke();
    points.forEach((px, index) => {
      const point = toCanvas(px, px * px);
      context.fillStyle = index === points.length - 1 ? GREEN : AMBER;
      context.beginPath();
      context.arc(point.x, point.y, index === points.length - 1 ? 7 : 4, 0, Math.PI * 2);
      context.fill();
    });
  }, [points]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  function step() {
    setPoints((history) => {
      const x = history[history.length - 1];
      return [...history, x - rate * 2 * x].slice(-24);
    });
  }

  return (
    <DiagramFrame
      eyebrow="Interactive diagram"
      title="Walk downhill"
      description="Loss L(w) = w²"
    >
      <canvas
        ref={canvasRef}
        className="h-[320px] w-full bg-bg"
        aria-label={`Gradient descent at weight ${current.toFixed(3)}`}
      />
      <div className="border-t border-border p-5">
        <label className="block text-xs font-semibold text-text-secondary">
          Learning rate η = {rate.toFixed(2)}
          <input
            type="range"
            min="0.05"
            max="1.1"
            step="0.05"
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
            className="mt-2 w-full accent-accent"
          />
        </label>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-text-secondary">
            weight <strong className="text-text-primary">{current.toFixed(3)}</strong>
            {" · "}loss{" "}
            <strong className="text-text-primary">
              {(current * current).toFixed(3)}
            </strong>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setPoints([4])} className="btn btn-ghost">
              <RotateCcw size={15} /> Reset
            </button>
            <button type="button" onClick={step} className="btn btn-primary">
              <StepForward size={15} /> Take one step
            </button>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

export function EntropyPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [probability, setProbability] = useState(0.5);
  const entropy =
    probability === 0 || probability === 1
      ? 0
      : -probability * Math.log2(probability) -
        (1 - probability) * Math.log2(1 - probability);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prepared = prepareCanvas(canvas);
    if (!prepared) return;
    const { context, width, height } = prepared;
    const pad = 42;
    context.strokeStyle = css("--border", "#dedfd8");
    context.beginPath();
    context.moveTo(pad, pad / 2);
    context.lineTo(pad, height - pad);
    context.lineTo(width - pad / 2, height - pad);
    context.stroke();
    context.strokeStyle = ACCENT;
    context.lineWidth = 3;
    context.beginPath();
    for (let p = 0.001; p < 1; p += 0.005) {
      const h = -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
      const x = pad + p * (width - pad * 1.5);
      const y = height - pad - h * (height - pad * 1.5);
      if (p < 0.006) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
    const pointX = pad + probability * (width - pad * 1.5);
    const pointY = height - pad - entropy * (height - pad * 1.5);
    context.fillStyle = GREEN;
    context.beginPath();
    context.arc(pointX, pointY, 7, 0, Math.PI * 2);
    context.fill();
  }, [entropy, probability]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  return (
    <DiagramFrame
      eyebrow="Interactive diagram"
      title="Tune the uncertainty"
      description="Binary entropy in bits"
    >
      <canvas
        ref={canvasRef}
        className="h-[290px] w-full bg-bg"
        aria-label={`Binary entropy ${entropy.toFixed(3)} bits at probability ${probability.toFixed(2)}`}
      />
      <div className="grid gap-4 border-t border-border p-5 sm:grid-cols-[1fr_auto]">
        <label className="text-xs font-semibold text-text-secondary">
          Probability of outcome A: {probability.toFixed(2)}
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={probability}
            onChange={(event) => setProbability(Number(event.target.value))}
            className="mt-3 w-full accent-accent"
          />
        </label>
        <div className="rounded-xl bg-accent-soft px-5 py-3 text-center">
          <div className="text-[10px] uppercase tracking-wider text-accent">
            entropy
          </div>
          <div className="font-bold text-accent">{entropy.toFixed(3)} bits</div>
        </div>
      </div>
    </DiagramFrame>
  );
}

const regressionPoints = [
  [-2.7, -1.8],
  [-2.1, -1.4],
  [-1.2, -0.4],
  [-0.5, 0.2],
  [0.3, 0.4],
  [1.1, 1.2],
  [1.8, 1.1],
  [2.5, 2.3],
] as const;

export function RegularizationPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lambda, setLambda] = useState(0);
  const slope = 0.78 / (1 + lambda);
  const fitError = regressionPoints.reduce(
    (sum, [x, y]) => sum + (y - slope * x) ** 2,
    0
  );

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prepared = prepareCanvas(canvas);
    if (!prepared) return;
    const { context, width, height } = prepared;
    drawAxes(context, width, height);
    const scale = Math.min(width / 8, height / 6);
    const project = (x: number, y: number) => ({
      x: width / 2 + x * scale,
      y: height / 2 - y * scale,
    });
    context.fillStyle = AMBER;
    regressionPoints.forEach(([x, y]) => {
      const point = project(x, y);
      context.beginPath();
      context.arc(point.x, point.y, 5, 0, Math.PI * 2);
      context.fill();
    });
    const left = project(-3.3, -3.3 * slope);
    const right = project(3.3, 3.3 * slope);
    context.strokeStyle = ACCENT;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(left.x, left.y);
    context.lineTo(right.x, right.y);
    context.stroke();
  }, [slope]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  return (
    <DiagramFrame
      eyebrow="Interactive diagram"
      title="Penalize a model's weight"
      description="More regularization flattens the fitted line"
    >
      <canvas
        ref={canvasRef}
        className="h-[300px] w-full bg-bg"
        aria-label={`Regression line with slope ${slope.toFixed(2)} and regularization ${lambda.toFixed(2)}`}
      />
      <div className="grid gap-4 border-t border-border p-5 sm:grid-cols-[1fr_auto]">
        <label className="text-xs font-semibold text-text-secondary">
          Regularization strength λ = {lambda.toFixed(2)}
          <input
            type="range"
            min="0"
            max="4"
            step="0.1"
            value={lambda}
            onChange={(event) => setLambda(Number(event.target.value))}
            className="mt-3 w-full accent-accent"
          />
        </label>
        <div className="flex gap-2 text-center">
          <div className="rounded-xl bg-surface-soft px-4 py-2">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary">
              slope
            </div>
            <div className="font-bold">{slope.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-accent-soft px-4 py-2">
            <div className="text-[10px] uppercase tracking-wider text-accent">
              fit error
            </div>
            <div className="font-bold text-accent">{fitError.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}
