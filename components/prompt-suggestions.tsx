"use client"

import { Sparkles, Zap, Globe, MessageSquare, ArrowUpRight } from "lucide-react"

const suggestions = [
  {
    icon: Sparkles,
    text: "Plan a launch for my new gym in HSR",
    iconColor: "text-accent",
  },
  {
    icon: Zap,
    text: "Forecast Friday demand for my cafe",
    iconColor: "text-accent",
  },
  {
    icon: Globe,
    text: "Draft a Bangalore expansion memo",
    iconColor: "text-accent",
  },
  {
    icon: MessageSquare,
    text: "Summarize last week's customer chats",
    iconColor: "text-accent",
  },
]

export function PromptSuggestions() {
  return (
    <div className="mx-auto mt-6 w-full max-w-3xl px-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            className="group flex items-center gap-4 rounded-xl border border-border/50 bg-card/50 p-4 text-left transition-all hover:border-border hover:bg-card/80 backdrop-blur-sm"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/50">
              <suggestion.icon className={`h-5 w-5 ${suggestion.iconColor}`} />
            </div>
            <span className="flex-1 text-sm text-foreground/90">{suggestion.text}</span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        ))}
      </div>
    </div>
  )
}
