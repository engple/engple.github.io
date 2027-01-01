import { useEffect, useState } from "react"

import { getSpeakDeadlineLabel } from "~/src/utils/speakPromotion"

/** Deadline label of the running Speak promotion, or undefined when there is none. */
export const useSpeakDeadline = () => {
  // Static HTML outlives its build date, so the actual deadline is resolved in the browser.
  const [label, setLabel] = useState<string | undefined>("1월 13일까지")

  useEffect(() => setLabel(getSpeakDeadlineLabel(new Date())), [])

  return label
}
