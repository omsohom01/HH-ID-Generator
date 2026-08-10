import type { Format } from "@/lib/types";

const options = [
  { id: "pfp" as const, num: "01", name: "PFP FRAME" },
  { id: "builder" as const, num: "02", name: "BUILDER ID" },
];

export function FormatSelector({ value, onChange }: { value: Format; onChange: (format: Format) => void }) {
  return (
    <div className="grid grid-cols-2 border-2 border-hh-dark shadow-sm" role="radiogroup" aria-label="Graphic format">
      {options.map(({ id, num, name }) => {
        const selected = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(id)}
            className={`group relative flex flex-col justify-between p-3.5 sm:p-4 text-left font-mono transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow ${
              selected
                ? "bg-hh-yellow text-hh-green-dark shadow-inner"
                : "bg-hh-dark text-hh-cream hover:bg-hh-green-dark hover:text-hh-yellow"
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-[11px] font-extrabold uppercase tracking-widest opacity-80">{num}</span>
              {selected && (
                <span className="inline-flex items-center gap-1 bg-hh-green-dark px-1.5 py-0.5 text-[9px] font-black uppercase text-hh-yellow animate-pulse">
                  ● ACTIVE
                </span>
              )}
            </div>
            <span className="mt-2.5 font-heading text-2xl sm:text-3xl font-extrabold uppercase leading-none transition-transform duration-200 group-hover:scale-[1.01]">
              {name}
            </span>
          </button>
        );
      })}
    </div>
  );
}


