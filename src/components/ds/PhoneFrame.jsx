/** 360 x 800 frame like the Figma artboards. On a real phone it simply fills the screen. */
export default function PhoneFrame({ children }) {
  return <main className="relative min-h-[800px] w-full max-w-[360px] overflow-hidden bg-ds-background shadow-xl sm:h-[800px]">{children}</main>;
}
