import { useEffect, useState } from "react"

const VARIANT_KEY = "engple.speakVariant"

const VARIANTS = ["a", "b", "c"] as const

export type SpeakVariant = (typeof VARIANTS)[number]

/** The visitor's stable notice copy variant, or undefined until assigned in the browser. */
export const useSpeakVariant = () => {
  const [variant, setVariant] = useState<SpeakVariant>()

  useEffect(() => setVariant(getOrAssignVariant()), [])

  return variant
}

const getOrAssignVariant = (): SpeakVariant => {
  const assigned = VARIANTS[Math.floor(Math.random() * VARIANTS.length)]!

  try {
    const stored = window.localStorage.getItem(VARIANT_KEY)
    const known = VARIANTS.find(variant => variant === stored)
    if (known) return known

    window.localStorage.setItem(VARIANT_KEY, assigned)
  } catch {
    // Storage may be unavailable; the assignment then lasts for this page only.
  }

  return assigned
}
