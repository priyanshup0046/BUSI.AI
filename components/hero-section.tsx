export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center px-6 pb-8 text-center">
      {/* Status Badge */}
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-4 py-2 backdrop-blur-sm">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        <span className="text-sm text-muted-foreground">
          Operator copilot · live in Bangalore
        </span>
      </div>

      {/* Main Headline */}
      <h1 className="max-w-4xl text-4xl font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl text-balance">
        Run your business with{" "}
        <span className="font-serif italic text-accent">one prompt.</span>
      </h1>

      {/* Subheadline */}
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed text-balance">
        The AI workspace for cafes, gyms, and ride operators. Ask anything, ship the
        next move — from menu pricing to demand forecasts.
      </p>
    </section>
  )
}
