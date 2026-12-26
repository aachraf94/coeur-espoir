import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const buttonClass =
  "inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-dark disabled:opacity-60";
export const secondaryButtonClass =
  "inline-flex items-center justify-center rounded-lg border border-brand px-4 py-2 font-medium text-brand transition hover:bg-brand/10 disabled:opacity-60";
const controlClass = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-ink";

export function PageTitle({ children, intro }: { children: ReactNode; intro?: string }) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-bold text-ink">{children}</h1>
      {intro && <p className="mt-2 max-w-2xl text-slate-600">{intro}</p>}
    </header>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-600">{children}</p>;
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-sand px-3 py-1 text-sm font-medium text-ink">{children}</span>;
}

export function Field({ label, ...props }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <input className={controlClass} {...props} />
    </label>
  );
}

export function TextArea({ label, ...props }: { label: string } & ComponentProps<"textarea">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <textarea className={controlClass} rows={4} {...props} />
    </label>
  );
}

export function Select({
  label,
  options,
  ...props
}: { label: string; options: [string, string][] } & ComponentProps<"select">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <select className={controlClass} {...props}>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Progress({ value, max, label }: { value: number; max: number; label: string }) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="mb-1 flex justify-between gap-2 text-sm">
        <span>{label}</span>
        <span className="font-medium">{percent} %</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 overflow-hidden rounded-full bg-slate-200"
      >
        <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function ButtonLink({ secondary, ...props }: { secondary?: boolean } & ComponentProps<typeof Link>) {
  return <Link className={secondary ? secondaryButtonClass : buttonClass} {...props} />;
}
