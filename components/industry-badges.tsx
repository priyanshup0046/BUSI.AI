const industries = ["CAFES", "GYMS", "MOBILITY", "RETAIL"]

export function IndustryBadges() {
  return (
    <div className="mx-auto mt-16 flex flex-wrap items-center justify-center gap-4 px-6">
      {industries.map((industry, index) => (
        <div key={industry} className="flex items-center gap-4">
          <span className="text-xs font-medium tracking-widest text-muted-foreground">
            {industry}
          </span>
          {index < industries.length - 1 && (
            <div className="h-px w-8 bg-border" />
          )}
        </div>
      ))}
    </div>
  )
}
