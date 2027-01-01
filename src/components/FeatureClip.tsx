import React, { useEffect, useRef } from "react"

import styled from "styled-components"

interface FeatureClipProps {
  src: string
  poster: string
  width: number
  height: number
  label: string
}

const FeatureClip: React.FC<FeatureClipProps> = ({
  src,
  poster,
  width,
  height,
  label,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          // Browsers may refuse autoplay; the controls still work.
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  return (
    <figure>
      <Video
        ref={videoRef}
        src={src}
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
        preload="none"
        controls
        loop
        muted
        playsInline
      />
      <Caption>화면 출처: 스픽 홈페이지</Caption>
    </figure>
  )
}

const Video = styled.video`
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--color-divider);
  border-radius: var(--border-radius-md);
`

const Caption = styled.figcaption`
  margin-top: var(--padding-xs);
  color: var(--color-text-3);
  font-size: var(--text-sm);
`

export default FeatureClip
