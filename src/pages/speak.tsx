import React, { useEffect, useState } from "react"

import { Link, type PageProps } from "gatsby"
import styled from "styled-components"

import FeatureClip from "~/src/components/FeatureClip"
import SEO from "~/src/components/seo"
import useSiteMetadata from "~/src/hooks/useSiteMetadata"
import { useSpeakDeadline } from "~/src/hooks/useSpeakDeadline"
import Layout from "~/src/layouts/layout"
import { trackEvent } from "~/src/utils/analytics"
import {
  type SpeakPageState,
  getSpeakPromotionUrl,
} from "~/src/utils/speakPromotion"

import freeTalkClip from "../images/speak/free-talk.mp4"
import freeTalkPoster from "../images/speak/free-talk.webp"
import lessonClip from "../images/speak/lesson.mp4"
import lessonPoster from "../images/speak/lesson.webp"
import pronunciationClip from "../images/speak/pronunciation.mp4"
import pronunciationPoster from "../images/speak/pronunciation.webp"

const PAGE_TITLE = "스픽에서는 어떻게 연습할까? 단점, 요금제, 환불까지"
const PAGE_DESCRIPTION =
  "스픽이 발음과 문장을 어떻게 고쳐 주는지 실제 화면으로 살펴보고, 아쉬운 점과 요금제 차이, 환불 조건까지 정리했어요."

const SPEAKING_TEST = [
  {
    korean: "주말에 뭐 했어요?",
    english: "What did you do over the weekend?",
  },
  {
    korean: "조금만 천천히 말해 줄래요?",
    english: "Could you speak a little more slowly?",
  },
  {
    korean: "생각 좀 해보고 알려 줄게요.",
    english: "Let me think about it and get back to you.",
  },
]

const SpeakPage: React.FC<PageProps<object, object, SpeakPageState | null>> = ({
  location,
}) => {
  const site = useSiteMetadata()
  const deadline = useSpeakDeadline()
  // Applied after hydration: the static HTML never knows the source post.
  const [source, setSource] = useState<SpeakPageState>()
  useEffect(() => setSource(location.state ?? undefined), [location.state])
  const expression = source?.expression

  const trackOutbound = (position: "top" | "middle" | "bottom") =>
    trackEvent("speak_outbound_click", {
      position,
      slug: source?.slug ?? "direct",
      slot: source?.slot ?? "direct",
    })

  return (
    <Layout hideFloatingControls>
      <SEO
        title={PAGE_TITLE}
        desc={PAGE_DESCRIPTION}
        url={`${site.siteUrl}/speak/`}
      />
      <Main>
        <Content>
          <Disclosure>
            [본 게시물은 파트너스 활동의 일환으로 소정의 수수료를 받습니다.]
            <br />
            [본 채널·게시물은 스픽 공식 채널이 아닌 개인 파트너스 활동입니다.]
          </Disclosure>

          <Header>
            <Title>
              {expression ? `'${expression}',` : "눈으로 익힌 영어,"}
              <br />
              대화할 때도 나올까요?
            </Title>
            <Lead>
              뜻을 아는 것과 입에서 나오는 것은 달라요. 아래 세 문장을 영어로
              말해 보세요. 한 문장에 3초씩, 꼭 소리 내서요.
            </Lead>
          </Header>

          <div>
            {SPEAKING_TEST.map(({ korean, english }) => (
              <TestItem key={korean}>
                <summary>{korean}</summary>
                <p lang="en">{english}</p>
              </TestItem>
            ))}
          </div>
          <TestResult>
            어려운 단어는 하나도 없어요. 그런데도 막혔다면 몰라서가 아니라 말해
            본 적이 적어서예요. 스픽은 이 연습만 집중해서 시키는 앱이에요. 스픽
            안내로는 <strong>20분 수업에 100문장</strong>을 말하게 됩니다.
          </TestResult>
          {deadline && (
            <DesktopAction>
              <ActionLink
                href={getSpeakPromotionUrl(source?.slot)}
                rel="sponsored nofollow"
                onClick={() => trackOutbound("top")}
              >
                스픽 새해 프로모션 보기
              </ActionLink>
              <ActionNote>{deadline} · 눌러도 바로 결제되지 않아요</ActionNote>
            </DesktopAction>
          )}

          <Section>
            <SectionTitle>설명은 짧게 듣고, 바로 말해요</SectionTitle>
            <Paragraph>
              강사가 <Phrase>over the holidays</Phrase>의 over가 기간을 뜻한다고
              알려 주면, 곧바로 그 문장을 말할 차례가 와요. 맞게 말하면 문장이
              초록색으로 바뀝니다.
            </Paragraph>
            <FeatureClip
              src={lessonClip as string}
              poster={lessonPoster as string}
              width={600}
              height={534}
              label="강사의 설명을 들은 뒤 Did you do anything exciting over the holidays?를 소리 내어 말하는 스픽 수업 화면"
            />
          </Section>

          <Section>
            <SectionTitle>latte에서 t만 틀려도 짚어 줘요</SectionTitle>
            <Paragraph>
              영상에서는 latte를 ‘laa·dai’로 잘못 발음했어요. 그러자 스픽이 틀린
              부분을 빨간색으로 보여 주고, t는 ‘ㅌ’과 비슷하지만 혀에 힘을 더
              줘야 한다고 알려 줍니다. tea, might, stay로 같은 소리를 들어 본 뒤
              다시 말해 볼 수도 있어요.
            </Paragraph>
            <FeatureClip
              src={pronunciationClip as string}
              poster={pronunciationPoster as string}
              width={600}
              height={534}
              label="latte 발음에서 틀린 부분을 빨간색으로 표시하고, 고쳐 말하면 초록색으로 바뀌는 스픽 발음 교정 화면"
            />
          </Section>

          <Section>
            <SectionTitle>대화하다 틀린 문장은 이유까지 알려 줘요</SectionTitle>
            <Paragraph>
              프리톡에서는 ‘내가 자기소개를 해야 하는 상황’처럼 한국어로 상황을
              적고 AI와 대화해요. 할 말이 안 떠오르면 힌트를 볼 수 있고, 틀리게
              말하면 이렇게 고쳐 줍니다.
            </Paragraph>
            <Correction>
              <p lang="en">
                <del>Yes, I have been U.S. one time.</del>
              </p>
              <p lang="en">
                Yes, I have been <ins>to the</ins> U.S. one time.
              </p>
            </Correction>
            <FeatureClip
              src={freeTalkClip as string}
              poster={freeTalkPoster as string}
              width={600}
              height={600}
              label="AI와 대화하다가 틀린 문장을 고치고, been 뒤에 to가 필요한 이유를 한국어로 설명하는 스픽 프리톡 화면"
            />
          </Section>
          {deadline && (
            <DesktopAction>
              <ActionLink
                href={getSpeakPromotionUrl(source?.slot)}
                rel="sponsored nofollow"
                onClick={() => trackOutbound("middle")}
              >
                스픽 새해 프로모션 보기
              </ActionLink>
              <ActionNote>{deadline} · 눌러도 바로 결제되지 않아요</ActionNote>
            </DesktopAction>
          )}

          <Section>
            <SectionTitle>문법책 대신 쓰기에는 부족해요</SectionTitle>
            <Paragraph>
              스픽을 써 본 영어 강사는 동명사나 관계부사 같은 문법을 깊게 다루지
              않는 점을 단점으로 꼽았어요. 문법을 처음부터 정리하고 싶다면
              문법책이 나아요.
            </Paragraph>
            <Paragraph>
              1년 동안 쓴 사람은 주제마다 5분쯤 되는 강의 영상이 있어서, 짧은
              영상도 보기 싫은 사람에게는 권하지 않는다고 했어요. 소리를 내기
              어려운 지하철에서만 공부할 수 있다면 스픽의 장점을 살리기도
              어렵습니다.
            </Paragraph>
          </Section>

          <Section>
            <SectionTitle>결제하기 전에 확인하세요</SectionTitle>
            <PlanTable>
              <thead>
                <tr>
                  <th scope="col">요금제</th>
                  <th scope="col">프리미엄</th>
                  <th scope="col">프리미엄 플러스</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">전체 수업, 롤플레이, 스마트 복습</th>
                  <td>가능</td>
                  <td>가능</td>
                </tr>
                <tr>
                  <th scope="row">맞춤 레슨</th>
                  <td>하루 3개</td>
                  <td>무제한</td>
                </tr>
                <tr>
                  <th scope="row">내 실수로 만든 수업, 맞춤 학습 계획</th>
                  <td>없음</td>
                  <td>가능</td>
                </tr>
              </tbody>
            </PlanTable>
            <Paragraph>
              수업을 따라가며 말하는 연습이 목적이라면 프리미엄으로도 충분해요.
            </Paragraph>
            <Paragraph>
              <strong>환불</strong> 스픽 웹사이트에서 결제했다면 7일째 되는
              날까지 전액 환불받을 수 있어요. 그 뒤에는 이용한 금액과 위약금을
              빼기 때문에 돌려받을 돈이 없을 수도 있습니다. 결제한 첫 주에 몇
              번이나 켰는지 보고 결정하세요. App Store에서 결제했다면 Apple에
              신청해야 해요.{" "}
              <TextLink
                href="https://help.speak.com/ko/articles/5358679"
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                스픽 환불 정책
              </TextLink>
            </Paragraph>
            <Paragraph>
              <strong>자동 결제</strong> 이용 기간이 끝나면 구독이 자동으로
              갱신돼요. 미리 취소해 두어도 만료일까지는 그대로 쓸 수 있습니다.
            </Paragraph>
          </Section>

          {deadline ? (
            <>
              <Section>
                <SectionTitle>올해는 소리 내어 시작해 보세요</SectionTitle>
                <Paragraph>
                  스픽 새해 프로모션은 딱 1월 13일까지예요. 이 페이지의 버튼으로
                  시작하면 이 기간에 가장 저렴한 가격으로 쓸 수 있어요. 새해맞이
                  영어 공부를 스픽과 함께해 보세요.
                </Paragraph>
              </Section>
              <BottomAction>
                <ActionLink
                  href={getSpeakPromotionUrl(source?.slot)}
                  rel="sponsored nofollow"
                  onClick={() => trackOutbound("bottom")}
                >
                  스픽 새해 프로모션 보기
                </ActionLink>
                <ActionNote>
                  {deadline} · 눌러도 바로 결제되지 않아요
                </ActionNote>
              </BottomAction>
            </>
          ) : (
            <Section>
              <SectionTitle>스픽 새해 프로모션이 끝났어요</SectionTitle>
              <Link to="/">잉플에서 영어 표현 보기</Link>
            </Section>
          )}
        </Content>
      </Main>
    </Layout>
  )
}

const Main = styled.main`
  min-width: var(--min-width);
  background-color: var(--color-post-background);
  word-break: keep-all;

  strong {
    font-weight: var(--font-weight-bold);
    color: var(--color-text);
  }
`

const Content = styled.div`
  width: 87.5%;
  max-width: 640px;
  margin: 0 auto;
  padding: var(--sizing-md) 0 var(--sizing-xl);

  @media (max-width: ${({ theme }) => theme.device.sm}) {
    padding-bottom: 0;
  }
`

const Disclosure = styled.p`
  color: var(--color-text-3);
  font-size: var(--text-sm);
  line-height: 1.6;
`

const Header = styled.header`
  margin: var(--sizing-md) 0;
`

const Title = styled.h1`
  margin-bottom: var(--sizing-base);
  color: var(--color-text);
  font-size: 2.25rem;
  font-weight: var(--font-weight-extra-bold);
  line-height: 1.3;
  overflow-wrap: anywhere;

  @media (max-width: ${({ theme }) => theme.device.sm}) {
    font-size: 1.75rem;
  }
`

const Lead = styled.p`
  color: var(--color-text-2);
  font-size: var(--text-md);
  line-height: 1.7;
`

const TestItem = styled.details`
  border-top: 1px solid var(--color-divider);

  &:last-child {
    border-bottom: 1px solid var(--color-divider);
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: var(--padding-sm) 0;
    color: var(--color-text);
    font-size: var(--text-md);
    font-weight: var(--font-weight-semi-bold);
    line-height: 1.5;
    cursor: pointer;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "영어로 보기";
      flex-shrink: 0;
      color: var(--color-primary);
      font-size: 0.875rem;
    }
  }

  &[open] summary::after {
    content: "접기";
  }

  p {
    padding-bottom: var(--padding-sm);
    color: var(--color-primary-strong);
    font-size: var(--text-md);
    font-weight: var(--font-weight-bold);
    line-height: 1.5;
  }
`

const Paragraph = styled.p`
  margin-bottom: var(--sizing-base);
  color: var(--color-text-2);
  font-size: var(--text-base);
  line-height: 1.8;
`

const TestResult = styled(Paragraph)`
  margin-top: var(--sizing-md);
`

const Phrase = styled.span.attrs({ lang: "en" })`
  color: var(--color-primary-strong);
  font-weight: var(--font-weight-semi-bold);
`

const Correction = styled.div`
  margin-bottom: var(--sizing-md);
  padding-left: var(--padding-sm);
  border-left: 3px solid var(--color-accent);
  color: var(--color-text);
  font-size: var(--text-md);
  line-height: 1.8;

  del {
    color: var(--color-text-3);
  }

  ins {
    background-color: var(--color-accent-soft);
    font-weight: var(--font-weight-bold);
    text-decoration: none;
  }
`

const PlanTable = styled.table`
  width: 100%;
  margin-bottom: var(--sizing-base);
  border-collapse: collapse;
  color: var(--color-text-2);
  font-size: 0.9375rem;
  line-height: 1.5;

  th,
  td {
    padding: 12px 8px;
    border-bottom: 1px solid var(--color-divider);
    text-align: left;
    vertical-align: top;
  }

  th:first-child {
    width: 44%;
    padding-left: 0;
  }

  thead th {
    color: var(--color-text);
    font-weight: var(--font-weight-bold);
  }

  tbody th {
    font-weight: normal;
  }
`

const TextLink = styled.a`
  color: var(--color-primary);
  text-decoration: underline;
`

const Section = styled.section`
  margin-top: var(--sizing-xl);
`

const SectionTitle = styled.h2`
  margin-bottom: var(--sizing-base);
  color: var(--color-text);
  font-size: var(--text-lg);
  font-weight: var(--font-weight-bold);
  line-height: 1.4;
`

const ActionLink = styled.a`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 3.25rem;
  border-radius: var(--border-radius-md);
  background-color: var(--color-primary-strong);
  color: var(--color-card);
  font-size: var(--text-md);
  font-weight: var(--font-weight-bold);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }
`

const ActionNote = styled.p`
  margin-top: var(--sizing-sm);
  color: var(--color-text-3);
  font-size: 0.8125rem;
  text-align: center;
`

const DesktopAction = styled.div`
  margin-top: var(--sizing-md);

  /* The bottom action stays on screen on small devices. */
  @media (max-width: ${({ theme }) => theme.device.sm}) {
    display: none;
  }
`

const BottomAction = styled.div`
  @media (max-width: ${({ theme }) => theme.device.sm}) {
    position: sticky;
    bottom: 0;
    margin: 0 -7.15%;
    padding: 12px 7.15% calc(12px + env(safe-area-inset-bottom));
    border-top: 1px solid var(--color-divider);
    background-color: var(--color-card);
  }
`

export default SpeakPage
