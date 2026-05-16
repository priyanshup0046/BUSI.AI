"use client"

import { Plus, Paperclip, Globe, Settings2, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AIChatInput() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm">
        {/* Input Area */}
        <div className="p-6">
          <input
            type="text"
            placeholder="Ask anything about your business — e.g. forecast tomorrow's footfall at Cafe #1..."
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground text-base focus:outline-none"
          />
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between border-t border-border/40 px-4 py-3">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-secondary/50">
              <Plus className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-secondary/50">
              <Paperclip className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-9 gap-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50">
              <Globe className="h-4 w-4" />
              <span className="text-sm">Web</span>
            </Button>
            <Button variant="ghost" size="sm" className="h-9 gap-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50">
              <Settings2 className="h-4 w-4" />
              <span className="text-sm">Agent</span>
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-secondary/50">
            <Mic className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
