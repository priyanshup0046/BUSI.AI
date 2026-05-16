"use client"

import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-screen-xl items-center justify-between px-6">
        <nav className="flex items-center gap-2 text-sm">
          <span className="text-foreground font-medium">Workspace</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">New thread</span>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Share
          </Button>
          <Button size="sm" className="bg-foreground text-background hover:bg-foreground/90 rounded-lg">
            Upgrade
          </Button>
        </div>
      </div>
    </header>
  )
}
