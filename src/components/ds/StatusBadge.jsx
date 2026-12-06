const tone = {
  success: 'bg-ds-success text-white',
  error: 'bg-danger text-white',
  primary: 'bg-ds-primary text-white',
  neutral: 'bg-ds-background border border-ds-line text-ds-ink',
};

/** Design System "Status Badge": always carries a text label. */
export default function StatusBadge({ tone: t = 'primary', children }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-medium ${tone[t]}`}>{children}</span>;
}
