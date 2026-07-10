import { BackgroundGlow } from "./background-glow"
import { BackgroundGrid } from "./background-grid"
import { BackgroundNoise } from "./background-noise"

export function Background() {
  return (
    <>
      <BackgroundGrid />
      <BackgroundGlow />
      <BackgroundNoise />
    </>
  )
}
