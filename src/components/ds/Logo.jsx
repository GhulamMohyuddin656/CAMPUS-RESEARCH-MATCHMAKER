/** Logo lock-up (icon + wordmark). Recreated as SVG from the Figma logo (the Figma logo was made with Figma AI). */
export default function Logo({ size = 48 }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center rounded-r12 bg-ds-primary" style={{ width: size, height: size }}>
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M12 6.5C10.6 5.4 8.5 5 6 5 4.9 5 4 5.1 3 5.4V18c1-.3 1.9-.4 3-.4 2.5 0 4.6.5 6 1.6 1.4-1.1 3.5-1.6 6-1.6 1.1 0 2 .1 3 .4V5.4C20 5.1 19.1 5 18 5c-2.5 0-4.6.4-6 1.5z" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-base font-semibold text-ds-ink">Campus Research</div>
        <div className="text-xl font-bold text-ds-primary">Matchmaker</div>
      </div>
    </div>
  );
}
