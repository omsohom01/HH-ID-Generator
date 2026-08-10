import type { BuilderDetails } from "@/lib/types";

export function BuilderForm({ value, onChange }: { value: BuilderDetails; onChange: (value: BuilderDetails) => void }) {
  const set = (key: keyof BuilderDetails, next: string) => onChange({ ...value, [key]: next });

  return (
    <div className="grid gap-3.5 sm:gap-4">
      <Field label="01 / NAME *" value={value.name} maxLength={42} placeholder="SOHOM ROY" onChange={(v) => set("name", v)} />
      <Field label="02 / ROLE / STACK *" value={value.role} maxLength={55} placeholder="FULL STACK + GENAI" onChange={(v) => set("role", v)} />
      <Field label="03 / TEAM / PROJECT (OPTIONAL)" value={value.team} maxLength={42} placeholder="HORIZON" onChange={(v) => set("team", v)} />
      <Field label="04 / X HANDLE (OPTIONAL)" value={value.xHandle} maxLength={32} placeholder="@ANKURBAG" onChange={(v) => set("xHandle", v)} />

      {/* BUILDER CLASS STICKER BLOCK */}
      <div className="group border-2 border-hh-dark bg-hh-pink p-3 sm:p-3.5 text-hh-yellow shadow-md transition-transform duration-200 hover:rotate-[-0.5deg]">
        <span className="block font-mono text-[10px] font-extrabold uppercase tracking-widest text-hh-cream">
          05 // YOUR BUILDER CLASS
        </span>
        {value.role.trim() ? (
          <p className="mt-0.5 font-heading text-2xl sm:text-3xl font-extrabold uppercase leading-none tracking-tight text-hh-yellow transition-all duration-300">
            {value.builderClass}
          </p>
        ) : (
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-hh-cream/90">
            ENTER YOUR STACK TO UNLOCK YOUR CLASS
          </p>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, placeholder, maxLength, onChange }: { label: string; value: string; placeholder: string; maxLength: number; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-hh-dark/70">
        {label}
      </span>
      <input
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        className="input-underline"
      />
    </label>
  );
}


