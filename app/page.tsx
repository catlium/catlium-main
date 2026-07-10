import { Footer } from "@/components/layout/footer"
import { Hero } from "../features/hero"
import { Technologies } from "../features/technologies"
import { Services } from "@/features/services"

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Technologies />
      <Footer />
    </main>
  )
}
