export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <span className="brand-mark" style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 32 32" width={size * 0.6} height={size * 0.6} fill="none">
        <path d="M6 7.5A2.5 2.5 0 0 1 8.5 5h11L26 11.5v13A2.5 2.5 0 0 1 23.5 27h-15A2.5 2.5 0 0 1 6 24.5v-17Z" fill="currentColor" opacity=".28" />
        <path d="M19.5 5v4.5a2 2 0 0 0 2 2H26" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="m11 18.5 3.2 3.2L21 15" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
