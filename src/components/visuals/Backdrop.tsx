/** Full-section background for a 3D scene. The scene stays pinned to the viewport while the section scrolls past. */
export default function Backdrop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-clip ${className}`}>
      <div className="sticky top-0 h-svh w-full">{children}</div>
    </div>
  );
}
