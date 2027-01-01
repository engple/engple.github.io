import { useEffect, useState } from "react"

const VARIANT_KEY = "engple.speakVariant"

export type SpeakVariant = "a" | "b"

/** The visitor's stable notice copy variant, or undefined until assigned in the browser. */
export const useSpeakVariant = () => {
  const [variant, setVariant] = useState<SpeakVariant>()

  useEffect(() => setVariant(getOrAssignVariant()), [])

  return variant
}

const getOrAssignVariant = (): SpeakVariant => {
  const assigned = Math.random() < 0.5 ? "a" : "b"

  try {
    const stored = window.localStorage.getItem(VARIANT_KEY)
    if (stored === "a" || stored === "b") return stored

    window.localStorage.setItem(VARIANT_KEY, assigned)
  } catch {
    // Storage may be unavailable; the assignment then lasts for this page only.
  }

  return assigned
}
