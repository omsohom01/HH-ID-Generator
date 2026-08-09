import type { BuilderDetails } from "@/lib/types";

export function BuilderForm({ value, onChange }: { value: BuilderDetails; onChange: (value: BuilderDetails) => void }) {
  const set = (key: keyof BuilderDetails, next: string) => onChange({ ...value, [key]: next });
  return (
    <div className="grid gap-4">
      <Field label="Name" required value={value.name} maxLength={42} placeholder="Sohom Roy" onChange={(v) => set("name", v)} />
      <Field label="Role / stack" required value={value.role} maxLength={55} placeholder="Full Stack + AI" onChange={(v) => set("role", v)} />
      <Field label="Tagline" value={value.tagline} maxLength={82} placeholder="Building strange things for the internet" onChange={(v) => set("tagline", v)} />
      <div className="rounded-xl border border-acid/25 bg-acid/[.06] px-4 py-3">
        <span className="text-[10px] font-bold uppercase tracking-[.2em] text-acid/70">Your builder title</span>
        <p className="mt-1 font-display text-lg font-bold text-acid">{value.title}</p>
      </div>
    </div>
  );
}

function Field({ label, value, placeholder, maxLength, required, onChange }: { label: string; value: string; placeholder: string; maxLength: number; required?: boolean; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[.18em] text-white/55">{label}{required && <span className="ml-1 text-orange-400">*</span>}</span>
      <input value={value} placeholder={placeholder} maxLength={maxLength} onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-[16px] text-white outline-none transition placeholder:text-white/25 focus:border-acid/70 focus:ring-2 focus:ring-acid/10" />
    </label>
  );
}
