import type { Metadata } from "next"

import { CtaBanner } from "@/components/marketing"
import { WorkGrid } from "@/features/work"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Recent CatLium projects — custom business software that streamlines operations and modern websites that build a strong digital presence.",
}

export default function WorkPage() {
  return (
    <>
      <WorkGrid className="pt-36 pb-24 md:pb-32" />

      <CtaBanner />
    </>
  )
}
