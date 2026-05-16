import { HeroSection } from "@/components/hero-section"
import { AIChatInput } from "@/components/ai-chat-input"
import { PromptSuggestions } from "@/components/prompt-suggestions"
import { IndustryBadges } from "@/components/industry-badges"
import { BackgroundEffects } from "@/components/background-effects"

export default function NewBusinessPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <BackgroundEffects />
      <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-16 pb-8">
        <HeroSection />
        <AIChatInput />
        <PromptSuggestions />
        <IndustryBadges />
      </div>
    </div>
  )
}
