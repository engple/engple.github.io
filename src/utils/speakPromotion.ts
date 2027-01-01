import { SPEAK_PROMOTION_END, SPEAK_PROMOTION_URL } from "~/src/constants"

const ONE_DAY_MS = 24 * 60 * 60 * 1000
const MAX_EXPRESSION_LENGTH = 24
const PRACTICE_HEADING_REGEX = /<h2\b[^>]*>(?:(?!<\/h2>)[\S\s])*연습해보기/
const TOPIC_BREAK_INDEX = 2

/** Carried from a post to the Speak page so its copy and analytics match the source. */
export interface SpeakPageState {
  expression?: string
  slug: string
  /** Notice placement, with the copy variant for the tested one */
  slot: "middle_a" | "middle_b" | "middle_c" | "end"
}

// Each tested copy has its own partner link so purchases can be told apart.
const PARTNER_REFS: Record<SpeakPageState["slot"], string> = {
  middle_a: "engple-a",
  middle_b: "engple-b",
  middle_c: "engple-c",
  end: "engple",
}

export const getSpeakPromotionUrl = (slot: SpeakPageState["slot"] = "end") =>
  `${SPEAK_PROMOTION_URL}&ref=${PARTNER_REFS[slot]}`

export const getSpeakDeadlineLabel = (now: Date) => {
  const daysLeft = Math.ceil(
    (SPEAK_PROMOTION_END.getTime() - now.getTime()) / ONE_DAY_MS,
  )

  if (daysLeft <= 0) return
  if (daysLeft === 1) return "오늘(1월 13일) 마감"
  if (daysLeft === 2) return "내일(1월 13일) 마감"

  return "1월 13일까지"
}

export const toPromotionExpression = (expression?: string) =>
  expression && expression.length <= MAX_EXPRESSION_LENGTH
    ? expression
    : undefined

/** Splits a post where the reader moves from studying examples to practicing. */
export const splitBeforePractice = (html: string): [string, string] => {
  const index =
    html.match(PRACTICE_HEADING_REGEX)?.index ??
    [...html.matchAll(/<h2\b/g)][TOPIC_BREAK_INDEX]?.index ??
    html.length

  return [html.slice(0, index), html.slice(index)]
}
