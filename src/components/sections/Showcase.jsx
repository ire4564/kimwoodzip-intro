import { useEffect, useRef, useState } from 'react'
import { showcaseReels } from '../../data/showcase.js'
import { useCopy } from '../../i18n/index.jsx'
import SectionHead from '../SectionHead.jsx'

const base = import.meta.env.BASE_URL

// 카드가 화면에 충분히 보일 때만 소리 없이 자동 재생하고, 벗어나면 멈춥니다.
// 영상은 preload="none"이라 화면에 들어오기 전에는 내려받지 않습니다.
// 멈춰 있을 때(재생 전 · 화면 밖 · 저전력 모드 등)는 인스타그램 원래 썸네일을 덮어 보여줍니다.
function ShowcaseCard({ reel, item, t, soundOn, onToggleSound }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !soundOn
    if (soundOn) video.play().catch(() => {})
  }, [soundOn])

  const stats = [
    { label: t.statLabels.reach, value: reel.reach },
    reel.comments
      ? { label: t.statLabels.comments, value: reel.comments }
      : { label: t.statLabels.shares, value: reel.shares },
    { label: t.statLabels.saves, value: reel.saves },
  ]

  return (
    <li className="showcase-card">
      <div className="showcase-card__media">
        <video
          ref={videoRef}
          src={`${base}showcase/${reel.id}.mp4`}
          poster={`${base}showcase/${reel.id}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={item.title}
          onClick={onToggleSound}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <img
          className={`showcase-card__cover${playing ? ' is-hidden' : ''}`}
          src={`${base}showcase/${reel.id}.jpg`}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <span className="showcase-card__tag">{item.tag}</span>
        <button
          type="button"
          className="showcase-card__sound"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? t.soundOff : t.soundOn}
        >
          {soundOn ? '🔊' : '🔇'}
        </button>
        <span className="showcase-card__views">
          ▶ {t.formatViews(reel.views)}
        </span>
      </div>
      <div className="showcase-card__body">
        <h3 className="showcase-card__title">{item.title}</h3>
        <p className="showcase-card__line">
          <span>{t.lineLabels.about}</span>
          {item.about}
        </p>
        <p className="showcase-card__line">
          <span>{t.lineLabels.viral}</span>
          {item.viral}
        </p>
        <dl className="showcase-card__stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{t.formatNum(s.value)}</dd>
            </div>
          ))}
        </dl>
        <a
          className="showcase-card__link"
          href={`https://www.instagram.com/kimwood.zip/reel/${reel.id}/`}
          target="_blank"
          rel="noreferrer"
        >
          {t.linkLabel} ↗
        </a>
      </div>
    </li>
  )
}

export default function Showcase() {
  const { copy } = useCopy()
  const t = copy.showcase
  // 소리는 한 번에 영상 하나만 켭니다.
  const [soundId, setSoundId] = useState(null)

  return (
    <section className="section" id="showcase">
      <div className="container">
        <SectionHead index={2} eyebrow={t.eyebrow} title={t.title} desc={t.desc} />
        <ul className="showcase-list">
          {showcaseReels.map((reel) => (
            <ShowcaseCard
              key={reel.id}
              reel={reel}
              item={t.items[reel.id]}
              t={t}
              soundOn={soundId === reel.id}
              onToggleSound={() => setSoundId((cur) => (cur === reel.id ? null : reel.id))}
            />
          ))}
        </ul>
        <p className="showcase-note">{t.note}</p>
      </div>
    </section>
  )
}
