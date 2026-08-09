import { CircleUserRound, IdCard } from "lucide-react";
import type { Format } from "@/lib/types";

const options = [
  { id: "pfp" as const, name: "PFP Frame", detail: "A bold square avatar for X, Discord & beyond", icon: CircleUserRound },
  { id: "builder" as const, name: "Builder ID", detail: "Your full builder identity in a share-ready pass", icon: IdCard },
];

export function FormatSelector({ value, onChange }: { value: Format; onChange: (format: Format) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Graphic format">
      {options.map(({ id, name, detail, icon: Icon }) => {
        const selected = value === id;
        return (
          <button key={id} type="button" role="radio" aria-checked={selected} onClick={() => onChange(id)}
            className={`group min-h-28 rounded-2xl border p-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid ${selected ? "border-acid bg-acid/[.08] shadow-acid" : "border-white/10 bg-white/[.035] hover:border-white/25 hover:bg-white/[.06]"}`}>
            <div className="flex items-start gap-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${selected ? "bg-acid text-ink" : "bg-white/10 text-white"}`}><Icon size={22} /></span>
              <span><span className="block font-display text-lg font-bold">{name}</span><span className="mt-1 block text-sm leading-5 text-white/55">{detail}</span></span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
