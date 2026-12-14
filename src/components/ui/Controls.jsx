import { useId } from 'react';

const inputBase =
  'w-full rounded-xl border border-line bg-surface px-3 h-10 text-sm text-ink placeholder:text-ink-4 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

export function OptionsPanel({ title = 'Settings', children }) {
  return (
    <aside className="card space-y-5 p-5 lg:sticky lg:top-24">
      <h2 className="text-base font-bold text-ink">{title}</h2>
      {children}
    </aside>
  );
}

export function RangeField({ label, value, min = 1, max = 100, step = 1, onChange, suffix = '%' }) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-ink-2">
          {label}
        </label>
        <span className="tabular rounded-lg bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
          {value}
          {suffix}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer"
      />
    </div>
  );
}

export function SelectField({ label, value, onChange, options }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink-2">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${inputBase} cursor-pointer`}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function NumberField({ label, value, onChange, placeholder, suffix = 'px', min = 1, max = 20000 }) {
  const id = useId();
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputBase} tabular pr-9`}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-ink-3">{suffix}</span>
      </div>
    </div>
  );
}

export function Segmented({ label, value, onChange, options }) {
  return (
    <div>
      {label && <span className="mb-2 block text-sm font-medium text-ink-2">{label}</span>}
      <div role="radiogroup" aria-label={label} className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-surface-2 p-1">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={`h-8 cursor-pointer rounded-lg text-xs font-semibold transition-colors ${
                active ? 'bg-surface text-brand shadow-sm' : 'text-ink-3 hover:text-ink'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const GRID_COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' };

export function ChoiceGrid({ label, value, onChange, options, cols = 2 }) {
  return (
    <div>
      {label && <span className="mb-2 block text-sm font-medium text-ink-2">{label}</span>}
      <div role="radiogroup" aria-label={label} className={`grid gap-2 ${GRID_COLS[cols]}`}>
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={`min-w-0 cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${
                active
                  ? 'border-brand bg-brand-soft text-brand ring-1 ring-brand'
                  : 'border-line bg-surface text-ink-2 hover:border-brand/50 hover:bg-surface-2'
              }`}
            >
              <span className="block truncate text-sm font-semibold">{o.label}</span>
              {o.sub && <span className="tabular mt-0.5 block truncate text-xs opacity-70">{o.sub}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CheckField({ label, checked, onChange }) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 cursor-pointer rounded border-line accent-brand"
      />
      {label}
    </label>
  );
}

export function ColorField({ label, value, onChange }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink-2">
        {label}
      </label>
      <div className="flex items-center gap-3">
        <input
          id={id}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-14 cursor-pointer rounded-xl border border-line bg-surface p-1"
        />
        <span className="tabular text-sm uppercase text-ink-3">{value}</span>
      </div>
    </div>
  );
}
