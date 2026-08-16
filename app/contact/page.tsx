import type { Metadata } from "next"

import { Contact } from "@/features/contact"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us where you are and where you want to go. Let's figure out the right technology and the right next step for your business.",
}

export default function ContactPage() {
  return <Contact />
}
