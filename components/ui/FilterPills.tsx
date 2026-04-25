"use client";

interface FilterPillsProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
  accentColor?: string;
}

export function FilterPills({ options, selected, onChange, accentColor }: FilterPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`pill ${selected === option ? "pill-active" : ""}`}
          style={
            selected === option && accentColor
              ? { backgroundColor: accentColor, borderColor: accentColor, color: "white" }
              : undefined
          }
        >
          {option}
        </button>
      ))}
    </div>
  );
}
