const VARIANTS = {
  primary:
    'bg-gradient-to-b from-blue-500 to-brand text-white shadow-md shadow-blue-600/25 ring-1 ring-inset ring-white/15 hover:from-blue-500 hover:to-brand-hover hover:shadow-lg hover:shadow-blue-600/30',
  secondary:
    'bg-surface text-ink ring-1 ring-inset ring-line shadow-sm hover:bg-surface-2 hover:ring-brand/40',
  soft: 'bg-brand-soft text-brand hover:bg-brand/15',
  ghost: 'text-ink-2 hover:bg-surface-2 hover:text-ink',
  danger: 'bg-err-soft text-err-ink hover:brightness-95',
};

const SIZES = {
  sm: 'h-9 gap-1.5 px-3.5 text-sm',
  md: 'h-11 gap-2 px-5 text-sm',
  lg: 'h-12 gap-2 px-7 text-base',
};

export default function Button({ as: Tag = 'button', variant = 'primary', size = 'md', className = '', ...props }) {
  const type = Tag === 'button' ? props.type || 'button' : undefined;
  return (
    <Tag
      {...props}
      type={type}
      className={`inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-xl font-semibold transition-all duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    />
  );
}
