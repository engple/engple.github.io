import React, { useEffect, useState } from "react"

import { Link, type PageProps } from "gatsby"
import styled from "styled-components"

import SEO from "~/src/components/seo"
import useSiteMetadata from "~/src/hooks/useSiteMetadata"
import { useSpeakDeadline } from "~/src/hooks/useSpeakDeadline"
import Layout from "~/src/layouts/layout"
import { trackEvent } from "~/src/utils/analytics"
import {
  type SpeakPageState,
  getSpeakPromotionUrl,
} from "~/src/utils/speakPromotion"

import freeTalkImage from "../images/speak/free-talk.webp"
import lessonImage from "../images/speak/lesson.webp"
import smartReviewImage from "../images/speak/smart-review.webp"

const PAGE_TITLE = "스픽 시작 전 확인할 것 - 장단점, 프리미엄 차이, 환불"
const PAGE_DESCRIPTION =
  "아는 영어가 입에서 안 나온다면 확인해 보세요. 스픽이 맞는 사람과 안 맞는 사람, 요금제 차이와 환불 조건을 정리했어요."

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

const STATS = [
  { value: "100문장", label: "20분 동안 말하는 양" },
  { value: "80%", label: "수업 중 직접 말하는 시간" },
  { value: "4.8점", label: "App Store 평가 18만 개" },
]

const FEATURES = [
  {
    name: "정규 수업: 표현을 배우고 바로 말해요",
    description:
      "짧은 강의로 표현을 익힌 뒤, 그 표현이 들어간 문장을 이어서 소리 내어 말해요. 수준과 관심사에 맞춰 수업을 고를 수 있어요.",
    image: lessonImage as string,
    alt: "영어 문장을 소리 내어 말하면 맞게 말한 단어가 초록색으로 표시되는 스픽 말하기 연습 화면",
  },
  {
    name: "프리톡: 내가 쓸 상황을 정해 대화해요",
    description:
      "카페 주문, 회의, 면접처럼 필요한 상황을 직접 정하고 AI와 대화해요. 말이 막히면 힌트도 볼 수 있어요. 사람 앞이 아니라서 틀려도 부담이 덜해요.",
    image: freeTalkImage as string,
    alt: "AI가 이름을 묻고, 대답할 문장을 힌트로 보여주는 스픽 대화 화면",
  },
  {
    name: "스마트 복습: 막혔던 표현을 다시 말해요",
    description:
      "한 번 배우고 잊어버리지 않도록, 막혔던 표현을 골라 다시 연습하게 해줘요.",
    image: smartReviewImage as string,
    alt: "배운 문장을 다시 말하며 복습하는 스픽 화면",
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

  const trackOutbound = (position: "top" | "bottom") =>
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
              {expression ? `'${expression}', ` : "아는 영어인데, "}
              <br />왜 말하려면 안 나올까요?
            </Title>
            <Lead>
              아래 문장을 <strong>3초 안에 영어로 소리 내어</strong> 말해
              보세요. 말한 다음에 눌러서 확인하면 돼요.
            </Lead>
          </Header>

          <TestList>
            {SPEAKING_TEST.map(({ korean, english }) => (
              <TestItem key={korean}>
                <summary>{korean}</summary>
                <p lang="en">{english}</p>
              </TestItem>
            ))}
          </TestList>
          <Paragraph>
            답을 보면 다 아는 단어인데 바로 안 나왔나요? 그렇다면 단어를 더
            외우기보다 <strong>입으로 말해본 횟수</strong>를 늘릴 때예요.
          </Paragraph>
          {deadline && (
            <TopAction>
              <ActionLink
                href={getSpeakPromotionUrl(source?.slot)}
                rel="sponsored nofollow"
                onClick={() => trackOutbound("top")}
              >
                스픽 새해 프로모션 보기
              </ActionLink>
              <ActionNote>{deadline} · 눌러도 바로 결제되지 않아요</ActionNote>
            </TopAction>
          )}

          <Section>
            <SectionTitle>스픽은 말하는 양을 늘려주는 앱이에요</SectionTitle>
            <Paragraph>
              강의를 듣고 끝내는 대신, 배운 표현을 그 자리에서 소리 내어 말해요.
            </Paragraph>
            <Stats>
              {STATS.map(({ value, label }) => (
                <li key={label}>
                  <strong>{value}</strong>
                  {label}
                </li>
              ))}
            </Stats>
            <StatsNote>
              스픽 홈페이지·App Store 한국 기준, 2027년 1월 1일 확인
            </StatsNote>
            {FEATURES.map(({ name, description, image, alt }) => (
              <FeatureItem key={name}>
                <FeatureName>{name}</FeatureName>
                <Paragraph>{description}</Paragraph>
                <Screenshot>
                  <img
                    src={image}
                    alt={alt}
                    width={640}
                    height={640}
                    loading="lazy"
                  />
                  <figcaption>화면 출처: 스픽 홈페이지</figcaption>
                </Screenshot>
              </FeatureItem>
            ))}
          </Section>

          <Section>
            <SectionTitle>이런 분이라면 잘 맞아요</SectionTitle>
            <List>
              <li>시험 영어는 했는데 말은 안 나오는 분</li>
              <li>사람과 바로 영어로 대화하기는 부담스러운 분</li>
              <li>하루 10분이라도 집에서 말하기 연습을 하고 싶은 분</li>
            </List>
            <Paragraph>
              <strong>이런 분에게는 안 맞을 수 있어요.</strong> 사용 후기에서
              아쉽다고 한 점을 모았어요.
            </Paragraph>
            <List>
              <li>문법을 원리부터 자세히 배우고 싶은 분</li>
              <li>비슷한 문장을 반복하는 연습이 금방 지루해지는 분</li>
              <li>소리 내어 말할 장소나 시간이 없는 분</li>
            </List>
          </Section>

          <Section>
            <SectionTitle>걱정된다면 첫 7일 안에 판단하세요</SectionTitle>
            <Paragraph>
              1년 이용권을 사고 몇 번 못 쓸까 봐 망설여진다면 이렇게 해보세요.
              스픽 웹사이트에서 결제하면{" "}
              <strong>7일째 되는 날까지 신청할 때 전액 환불</strong>받을 수
              있어요.
            </Paragraph>
            <Steps>
              <li>
                <strong>1일 차</strong> 수준에 맞는 수업 하나를 끝까지 말해요.
              </li>
              <li>
                <strong>2~5일 차</strong> 프리톡에서 실제로 쓸 상황을 정해 하루
                10분씩 대화해요.
              </li>
              <li>
                <strong>6일 차</strong> 나흘 이상 켰는지 확인해요. 아니라면 7일
                차가 지나기 전에 환불을 신청하세요.
              </li>
            </Steps>
          </Section>

          <Section>
            <SectionTitle>결제 전에 많이 묻는 질문</SectionTitle>
            <Faq>
              <summary>프리미엄과 프리미엄 플러스, 뭐가 달라요?</summary>
              <p>
                전체 수업과 롤플레이, 스마트 복습은 둘 다 쓸 수 있어요. 맞춤
                레슨은 프리미엄이 하루 3개까지, 플러스는 무제한이에요. 개인 맞춤
                학습 계획과 자주 하는 실수로 만든 수업은 플러스에만 있어요. 정규
                수업 위주로 쓴다면 프리미엄부터 살펴보세요. 이용권과 금액은
                스픽에 가입한 뒤 결제 전에 확인하세요.
              </p>
            </Faq>
            <Faq>
              <summary>영어를 거의 못해도 쓸 수 있어요?</summary>
              <p>
                네. 수준에 맞춰 수업을 고를 수 있어요. 처음에는 프리톡보다 정규
                수업으로 말할 문장을 익히는 편이 쉬워요.
              </p>
            </Faq>
            <Faq>
              <summary>7일이 지나면 환불이 안 되나요?</summary>
              <p>
                이용한 금액과 위약금을 뺀 부분 환불만 가능하고, 돌려받을 금액이
                없을 수도 있어요. App Store에서 결제하면 환불도 Apple에 신청해야
                해요.{" "}
                <a
                  href="https://help.speak.com/ko/articles/5358679"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  스픽 환불 정책
                </a>
              </p>
            </Faq>
            <Faq>
              <summary>1년 뒤에 자동으로 결제되나요?</summary>
              <p>
                네, 구독은 만료일에 자동으로 갱신돼요. 계속 쓸 생각이 없다면
                만료일 전에 구독을 취소하세요. 취소해도 만료일까지는 쓸 수
                있어요.
              </p>
            </Faq>
          </Section>

          {deadline ? (
            <>
              <Section>
                <SectionTitle>올해는 영어로 말해보고 싶다면</SectionTitle>
                <Paragraph>
                  딱 1월 13일까지만 진행되는 신년 프로모션이에요. 이 페이지의
                  버튼으로 시작하면 해당 기간 동안 가장 저렴한 가격으로 시작할
                  수 있어요. 새해맞이 영어 공부는 스픽과 함께해 보세요.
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
              <SectionTitle>스픽 새해 프로모션은 종료되었어요</SectionTitle>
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

const Disclosable = styled.details`
  border: 1px solid var(--color-divider);
  border-radius: var(--border-radius-md);
  background-color: var(--color-card);

  & + & {
    margin-top: 10px;
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: var(--padding-sm) var(--padding-md);
    color: var(--color-text);
    font-size: var(--text-base);
    font-weight: var(--font-weight-semi-bold);
    line-height: 1.5;
    cursor: pointer;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "+";
      flex-shrink: 0;
      color: var(--color-primary);
    }
  }

  &[open] summary::after {
    content: "−";
  }

  p {
    padding: 0 var(--padding-md) var(--padding-sm);
    color: var(--color-text-2);
    line-height: 1.7;
  }

  a {
    color: var(--color-primary);
    text-decoration: underline;
  }
`

const TestList = styled.div`
  margin-bottom: var(--sizing-md);
`

const TestItem = styled(Disclosable)`
  &:not([open]) summary::after {
    content: "정답 보기";
    font-size: 0.875rem;
  }

  p {
    color: var(--color-primary-strong);
    font-size: var(--text-md);
    font-weight: var(--font-weight-bold);
  }
`

const Faq = styled(Disclosable)``

const Paragraph = styled.p`
  margin-bottom: var(--sizing-base);
  color: var(--color-text-2);
  font-size: var(--text-base);
  line-height: 1.8;
`

const Section = styled.section`
  margin-top: var(--sizing-lg);
  padding-top: var(--sizing-lg);
  border-top: 1px solid var(--color-divider);
`

const SectionTitle = styled.h2`
  margin-bottom: var(--sizing-base);
  color: var(--color-text);
  font-size: var(--text-lg);
  font-weight: var(--font-weight-bold);
  line-height: 1.4;
`

const Stats = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;

  li {
    padding: var(--padding-sm) 8px;
    border-radius: var(--border-radius-md);
    background-color: var(--color-primary-soft);
    color: var(--color-text-2);
    font-size: 0.8125rem;
    line-height: 1.5;
    text-align: center;
  }

  strong {
    display: block;
    margin-bottom: 4px;
    color: var(--color-primary-strong);
    font-size: var(--text-title);
  }
`

const StatsNote = styled.p`
  margin-top: var(--sizing-sm);
  color: var(--color-text-3);
  font-size: var(--text-sm);
`

const FeatureItem = styled.div`
  margin-top: var(--sizing-lg);
`

const FeatureName = styled.h3`
  margin-bottom: var(--sizing-sm);
  color: var(--color-text);
  font-size: var(--text-md);
  font-weight: var(--font-weight-bold);
  line-height: 1.5;
`

const Screenshot = styled.figure`
  max-width: 480px;
  margin: 0 auto;

  img {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid var(--color-divider);
    border-radius: var(--border-radius-md);
  }

  figcaption {
    margin-top: var(--sizing-sm);
    color: var(--color-text-3);
    font-size: var(--text-sm);
    text-align: center;
  }
`

const List = styled.ul`
  margin-bottom: var(--sizing-base);
  padding-left: 1.25rem;
  list-style: disc;
  color: var(--color-text-2);
  line-height: 1.8;
`

const Steps = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: var(--color-text-2);
  line-height: 1.7;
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

const TopAction = styled.div`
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
