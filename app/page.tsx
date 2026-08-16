import { CtaBanner } from "@/components/marketing"
import { Hero } from "@/features/hero"
import {
  ServicesOverview,
  ValueProposition,
  WhyChooseCompact,
  WorkPreview,
} from "@/features/home"

export default function Home() {
  return (
    <main>
      <Hero />

      <ValueProposition />

      <ServicesOverview />

      <WorkPreview />

      <WhyChooseCompact />

      <CtaBanner />
    </main>
  )
}
