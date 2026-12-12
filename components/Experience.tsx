"use client"

import NatureJourney, { DEFAULT_STOPS } from "./NatureJourney"

export default function Experience() {
  return (
    <NatureJourney
      id="experience"
      stops={DEFAULT_STOPS}
      eyebrow="Career expedition · 2018 → 2026+"
      heading="Journey"
      startLabel="2018"
      showSoundToggle
    />
  )
}
