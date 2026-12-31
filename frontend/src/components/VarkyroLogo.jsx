/** VARKYRO ONLINE logo image, used in every logo slot. */
export default function VarkyroLogo({
  className = 'w-8 h-8',
  alt = 'VARKYRO ONLINE logo',
}) {
  return (
    <img
      src="/varkyro-logo.svg"
      className={`select-none shrink-0 object-contain ${className}`}
      alt={alt}
    />
  );
}

/** Mark + serif wordmark. */
export function VarkyroWordmark({ className = '', tone = 'dark', size = 'md' }) {
  const text = tone === 'light' ? 'text-white' : 'text-[#16130F]';
  const sizes = {
    sm: { mark: 'w-6 h-6', text: 'text-[20px]' },
    md: { mark: 'w-7 h-7', text: 'text-[24px]' },
  };
  const s = sizes[size] ?? sizes.md;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <VarkyroLogo className={s.mark} alt="" tone={tone} variant="mark" />
      <span className={`font-display ${s.text} leading-none tracking-[-0.035em] ${text}`}>VARKYRO ONLINE</span>
    </span>
  );
}
