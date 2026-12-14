import { useId } from 'react';
import { LEVELS, OTHER_ROLE, ROLES, ROLE_GROUPS } from '../../data/roles';
import { ChoiceGrid } from '../ui/Controls';

export const inputClass =
  'w-full rounded-xl border border-line bg-surface px-3.5 text-sm text-ink placeholder:text-ink-4 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

export function TextArea({ label, hint, value, onChange, rows = 6, placeholder, maxLength = 20000, optional }) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink-2">
          {label}
          {optional && <span className="ml-1.5 text-xs font-normal text-ink-4">(optional)</span>}
        </label>
        <span className="tabular text-xs text-ink-4">{value.length.toLocaleString()}</span>
      </div>
      <textarea
        id={id}
        rows={rows}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} resize-y py-3 leading-relaxed`}
      />
      {hint && <p className="mt-1.5 text-xs text-ink-3">{hint}</p>}
    </div>
  );
}

export function TextInput({ label, value, onChange, placeholder, maxLength = 300, hint, optional }) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink-2">
          {label}
          {optional && <span className="ml-1.5 text-xs font-normal text-ink-4">(optional)</span>}
        </label>
        <span className="tabular text-xs text-ink-4">{value.length}</span>
      </div>
      <input
        id={id}
        type="text"
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} h-11`}
      />
      {hint && <p className="mt-1.5 text-xs text-ink-3">{hint}</p>}
    </div>
  );
}

export default function RolePicker({ role, onRole, customRole, onCustomRole, level, onLevel, showError, autoLabel, hideLevel }) {
  const selectId = useId();
  const customId = useId();
  const missing = showError && ((!role && !autoLabel) || (role === OTHER_ROLE && !customRole.trim()));

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor={selectId} className="mb-2 block text-sm font-semibold text-ink">
          Which role do you want? <span className="text-err-ink">*</span>
        </label>
        <select
          id={selectId}
          value={role}
          onChange={(e) => onRole(e.target.value)}
          aria-invalid={missing && !role}
          className={`${inputClass} h-11 cursor-pointer ${missing && !role ? 'border-err-ink' : ''}`}
        >
          <option value={autoLabel ? 'auto' : ''}>{autoLabel || 'Select your desired role…'}</option>
          {ROLE_GROUPS.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.keys.map((k) => (
                <option key={k} value={k}>
                  {ROLES[k].label}
                </option>
              ))}
            </optgroup>
          ))}
          <option value={OTHER_ROLE}>Other (type your own)…</option>
        </select>
        {missing && !role && <p className="mt-1.5 text-xs font-medium text-err-ink">Please choose the role you are applying for.</p>}
      </div>

      {role === OTHER_ROLE && (
        <div>
          <label htmlFor={customId} className="mb-2 block text-sm font-medium text-ink-2">
            Type your desired role
          </label>
          <input
            id={customId}
            type="text"
            value={customRole}
            maxLength={80}
            placeholder="e.g. Cloud Solutions Architect"
            onChange={(e) => onCustomRole(e.target.value)}
            aria-invalid={missing}
            className={`${inputClass} h-11 ${missing ? 'border-err-ink' : ''}`}
          />
          {missing && <p className="mt-1.5 text-xs font-medium text-err-ink">Type the role so we can check your match.</p>}
          <p className="mt-1.5 text-xs text-ink-3">Custom roles are checked on structure, impact and writing. Pick a listed role for keyword matching.</p>
        </div>
      )}

      {!hideLevel && <ChoiceGrid label="Your experience level" value={level} onChange={onLevel} options={LEVELS} cols={2} />}
    </div>
  );
}
