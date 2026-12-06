const tone = {
  success: 'bg-success text-white',
  error: 'bg-danger text-white',
  primary: 'bg-primary text-white',
  neutral: 'bg-background border border-line text-ink',
};

/** Design System "Status Badge": always carries a text label. */
export default function StatusBadge({ tone: t = 'primary', children }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-medium ${tone[t]}`}>{children}</span>;
}
