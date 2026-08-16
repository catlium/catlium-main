import type { Metadata } from "next"

import { CtaBanner } from "@/components/marketing"
import { Services } from "@/features/services"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, custom applications, SEO, deployment, and digital marketing — CatLium's end-to-end digital solutions that help businesses establish, improve, and grow online.",
}

export default function ServicesPage() {
  return (
    <>
      <Services className="pt-36 pb-24 md:pb-32" />

      <CtaBanner />
    </>
  )
}
