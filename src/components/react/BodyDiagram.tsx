import { useState } from "react";

type Zone = { label: string; shape: "rect" | "ellipse"; x: number; y: number; w: number; h: number; r?: number };

const common = (view: "front" | "back"): Zone[] => {
  const left = view === "front" ? "Right" : "Left";
  const right = view === "front" ? "Left" : "Right";
  return [
    { label: `${left} upper arm`, shape: "rect", x: 38, y: 80, w: 20, h: 56, r: 9 },
    { label: `${left} forearm`, shape: "rect", x: 34, y: 140, w: 20, h: 56, r: 9 },
    { label: `${left} hand`, shape: "rect", x: 30, y: 200, w: 20, h: 24, r: 8 },
    { label: `${right} upper arm`, shape: "rect", x: 142, y: 80, w: 20, h: 56, r: 9 },
    { label: `${right} forearm`, shape: "rect", x: 146, y: 140, w: 20, h: 56, r: 9 },
    { label: `${right} hand`, shape: "rect", x: 150, y: 200, w: 20, h: 24, r: 8 },
    { label: `${left} thigh`, shape: "rect", x: 66, y: 222, w: 32, h: 84, r: 12 },
    { label: `${right} thigh`, shape: "rect", x: 102, y: 222, w: 32, h: 84, r: 12 },
    { label: `${left} calf`, shape: "rect", x: 68, y: 310, w: 28, h: 72, r: 11 },
    { label: `${right} calf`, shape: "rect", x: 104, y: 310, w: 28, h: 72, r: 11 },
    { label: `${left} foot`, shape: "rect", x: 64, y: 386, w: 32, h: 16, r: 6 },
    { label: `${right} foot`, shape: "rect", x: 104, y: 386, w: 32, h: 16, r: 6 },
  ];
};

const front: Zone[] = [
  { label: "Head / face", shape: "ellipse", x: 100, y: 34, w: 22, h: 26 },
  { label: "Neck", shape: "rect", x: 91, y: 62, w: 18, h: 16, r: 4 },
  { label: "Chest", shape: "rect", x: 62, y: 80, w: 76, h: 52, r: 10 },
  { label: "Stomach / ribs", shape: "rect", x: 66, y: 134, w: 68, h: 54, r: 10 },
  { label: "Hip / groin", shape: "rect", x: 66, y: 190, w: 68, h: 28, r: 10 },
  ...common("front"),
];

const back: Zone[] = [
  { label: "Back of head", shape: "ellipse", x: 100, y: 34, w: 22, h: 26 },
  { label: "Back of neck", shape: "rect", x: 91, y: 62, w: 18, h: 16, r: 4 },
  { label: "Upper back", shape: "rect", x: 62, y: 80, w: 76, h: 56, r: 10 },
  { label: "Lower back", shape: "rect", x: 66, y: 138, w: 68, h: 50, r: 10 },
  { label: "Glute / hip", shape: "rect", x: 66, y: 190, w: 68, h: 28, r: 10 },
  ...common("back"),
];

export const placementOptions = Array.from(new Set([...front, ...back].map((z) => z.label)));

export function BodyDiagram({ selected, onToggle }: { selected: string[]; onToggle: (label: string) => void }) {
  const [view, setView] = useState<"front" | "back">("front");
  const zones = view === "front" ? front : back;
  return (
    <div>
      <div className="mb-3 flex justify-center gap-2" role="group" aria-label="Body view">
        {(["front", "back"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={`font-ui border px-4 py-1.5 text-xs uppercase tracking-[0.2em] ${view === v ? "border-[var(--color-4)] bg-[var(--color-4)] text-background" : "border-[var(--color-19)] text-foreground"}`}
          >
            {v}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 200 410" className="mx-auto h-[360px] w-auto" role="group" aria-label={`Body diagram, ${view} view. Use the placement buttons below for keyboard selection.`}>
        {zones.map((z) => {
          const on = selected.includes(z.label);
          const common = {
            fill: on ? "rgb(201 162 74 / 0.6)" : "#1a1411",
            stroke: on ? "#c9a24a" : "#8a6b2f",
            strokeWidth: 1.2,
            className: "cursor-pointer transition-colors hover:fill-[rgb(201_162_74/0.3)]",
            onClick: () => onToggle(z.label),
          };
          return z.shape === "ellipse" ? (
            <ellipse key={z.label} cx={z.x} cy={z.y} rx={z.w} ry={z.h} {...common}>
              <title>{z.label}</title>
            </ellipse>
          ) : (
            <rect key={z.label} x={z.x} y={z.y} width={z.w} height={z.h} rx={z.r} {...common}>
              <title>{z.label}</title>
            </rect>
          );
        })}
      </svg>
    </div>
  );
}
