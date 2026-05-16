export function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Subtle radial gradient from center */}
      <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-radial from-accent/5 via-transparent to-transparent blur-3xl" />
      
      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-gradient-radial from-accent/8 via-transparent to-transparent blur-3xl" />
    </div>
  )
}
