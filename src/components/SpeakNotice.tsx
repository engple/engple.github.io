import React, { useEffect, useRef } from "react"

import { Link } from "gatsby"
import styled, { css } from "styled-components"

import { useSpeakDeadline } from "~/src/hooks/useSpeakDeadline"
import { type SpeakVariant, useSpeakVariant } from "~/src/hooks/useSpeakVariant"
import { trackEvent } from "~/src/utils/analytics"
import {
  type SpeakPageState,
  getSpeakPromotionUrl,
} from "~/src/utils/speakPromotion"

interface SpeakNoticeProps {
  expression?: string
  slug: string
  placement: "middle" | "end"
}

const SpeakNotice: React.FC<SpeakNoticeProps> = ({
  expression,
  slug,
  placement,
}) => {
  const deadline = useSpeakDeadline()
  const variant = useSpeakVariant()
  const panelRef = useRef<HTMLElement>(null)
  // The variant exists only in the browser, so the static HTML of posts never contains this ad.
  const slot = deadline && variant && getSlot(placement, variant)

  useEffect(() => {
    if (!panelRef.current || !slot) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return

        trackEvent("speak_notice_view", { slug, slot })
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(panelRef.current)

    return () => observer.disconnect()
  }, [slug, slot])

  if (!slot) return

  const state: SpeakPageState = { expression, slug, slot }
  const copy = getCopy(slot, expression)

  return (
    <Panel ref={panelRef} aria-label="스픽 새해 프로모션" data-nosnippet>
      <Label>
        {slot === "middle_c" && "광고 · "}스픽 새해 프로모션 {deadline}
      </Label>
      <Heading>{copy.heading}</Heading>
      <Description>{copy.description}</Description>
      {slot === "middle_c" ? (
        <DirectLink
          href={getSpeakPromotionUrl(slot)}
          rel="sponsored nofollow"
          onClick={() => {
            trackEvent("speak_notice_click", { slug, slot })
            trackEvent("speak_outbound_click", {
              position: "notice",
              slug,
              slot,
            })
          }}
        >
          {copy.action}
        </DirectLink>
      ) : (
        <NoticeLink
          to="/speak/"
          state={state}
          onClick={() => trackEvent("speak_notice_click", { slug, slot })}
        >
          {copy.action}
        </NoticeLink>
      )}
      {/* The /speak/ page carries the ad disclosure for the other slots. */}
      {slot === "middle_c" && (
        <Disclosure>
          [본 게시물은 파트너스 활동의 일환으로 소정의 수수료를 받습니다.]
        </Disclosure>
      )}
    </Panel>
  )
}

const getSlot = (
  placement: SpeakNoticeProps["placement"],
  variant: SpeakVariant,
): SpeakPageState["slot"] => (placement === "end" ? "end" : `middle_${variant}`)

const getCopy = (slot: SpeakPageState["slot"], expression?: string) => {
  if (slot === "end") return END_COPY
  if (slot === "middle_a") return QUIZ_COPY

  // B and C differ only in where the button leads.
  return {
    heading: expression
      ? `'${expression}' 써서 말해 볼 상대가 없다면?`
      : "배운 표현을 써 볼 상대가 없다면?",
    description:
      "스픽에서는 AI와 영어로 대화해요. 틀리게 말하면 그 자리에서 이유까지 알려 줍니다.",
    action:
      slot === "middle_c"
        ? "스픽 새해 프로모션 보기"
        : "AI가 고쳐 주는 장면 보기",
  }
}

// The /speak/ page opens with the answer.
const QUIZ_COPY = {
  heading: <span lang="en">Yes, I have been U.S. one time.</span>,
  description:
    "“미국에 가 본 적 있어요?”라는 질문에 이렇게 답했어요. 뜻은 통하지만 틀린 곳이 있는데, 어디일까요?",
  action: "정답 보기",
}

const END_COPY = {
  heading: "눈으로 익힌 표현, 이제 말해 볼까요?",
  description:
    "말하기 앱 스픽이 발음과 문장을 어떻게 고쳐 주는지, 실제 화면과 함께 정리했어요.",
  action: "스픽 살펴보기",
}

const Panel = styled.aside`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: var(--post-width);
  margin: var(--sizing-lg) auto;
  padding: var(--padding-md);
  border: 1px solid var(--color-gray-2);
  border-radius: var(--border-radius-md);
  background: var(--gradient-surface);
`

const Label = styled.p`
  color: var(--color-text-3);
  font-size: 0.8125rem;
  font-weight: var(--font-weight-medium);
`

const Heading = styled.p`
  color: var(--color-text);
  font-size: var(--text-title);
  font-weight: var(--font-weight-bold);
  line-height: 1.4;
  word-break: keep-all;
`

const Description = styled.p`
  color: var(--color-text-2);
  font-size: var(--text-base);
  line-height: 1.6;
  word-break: keep-all;
`

const actionStyle = css`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  margin-top: 4px;
  padding: 0 20px;
  border-radius: 999px;
  background-color: var(--color-primary-strong);
  color: var(--color-card);
  font-size: var(--text-base);
  font-weight: var(--font-weight-bold);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }
`

const NoticeLink = styled(Link)`
  ${actionStyle}
`

const DirectLink = styled.a`
  ${actionStyle}
`

const Disclosure = styled.p`
  color: var(--color-text-3);
  font-size: var(--text-sm);
  line-height: 1.5;
`

export default SpeakNotice
