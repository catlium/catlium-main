import { Footer } from "@/components/layout/footer"
import { Hero } from "../features/hero"
import { Technologies } from "../features/technologies"
import { Services } from "@/features/services"
import { WhyChoose } from "@/features/marketing/why-choose"

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChoose />
      <Services />
      <Technologies />
      <Footer />
    </main>
  )
}
