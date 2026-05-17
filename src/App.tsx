import { useState, useCallback, useEffect } from 'react'
import styles from './App.module.css'

const pages = ['hero', 'inventor', 'origin', 'technique', 'listen'] as const
const pageLabels = ['Home', 'Inventor', 'Origin', 'Technique', 'Listen']

export default function App() {
  const [currentPage, setCurrentPage] = useState(0)
  const [activeTech, setActiveTech] = useState(0)
  const [activeVideo, setActiveVideo] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goTo = useCallback((index: number) => {
    if (index === currentPage || isTransitioning) return
    if (index < 0 || index >= pages.length) return
    setIsTransitioning(true)
    setCurrentPage(index)
    setTimeout(() => setIsTransitioning(false), 1400)
  }, [currentPage, isTransitioning])

  useEffect(() => {
    let lastWheel = 0
    function handleWheel(e: WheelEvent) {
      e.preventDefault()
      const now = Date.now()
      if (now - lastWheel < 1500) return
      lastWheel = now
      if (e.deltaY > 0 || e.deltaX > 0) goTo(currentPage + 1)
      else if (e.deltaY < 0 || e.deltaX < 0) goTo(currentPage - 1)
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(currentPage + 1) }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(currentPage - 1) }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKey)
    }
  }, [currentPage, goTo])

  const videos = [
    { title: '演奏片段 1', src: '' },
    { title: '演奏片段 2', src: '' },
    { title: '演奏片段 3', src: '' },
  ]

  const techniques = [
    { num: '01', label: 'PERCUSSION', title: '打击与节奏', desc: '使用竹棍敲击琴弦，产生极具穿透力的打击感。通过改变敲击位置和力度，创造出丰富的节奏层次。' },
    { num: '02', label: 'RESONANCE', title: '口腔共鸣', desc: '演奏者的口腔作为动态滤波器，改变共鸣腔大小，产生类似电音合成器的"哇音"效果。' },
    { num: '03', label: 'HARMONICS', title: '泛音演奏', desc: '轻触琴弦节点位置，激发空灵的泛音序列。结合效果器，将单弦振动层层叠加，构建音频宇宙。' },
  ]

  return (
    <div className={styles.app}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.navLogo}>
            <div className={styles.logoDot} />
            <span>COSMIC BOW</span>
          </div>
        </div>
      </nav>

      <div className={styles.pageContainer}>
        <div className={styles.pageTrack} style={{ transform: `translateX(-${currentPage * 100}vw)` }}>

          {/* Page 0: Hero */}
          <section className={styles.page}>
            <div className={styles.heroBg} />
            <div className={styles.heroContent}>
              <div className={styles.heroBadge}>
                <span>宇宙弓（中国）</span>
              </div>
              <h1 className={styles.heroTitle}>COSMIC BOW</h1>
              <p className={styles.heroTagline}>"The ancestral resonance meets the infinite space."</p>
              <p className={styles.heroDesc}>
                宇宙弓只向真正臣服的心敞开——放下技巧，俯身于宇宙，弦音自会回应。
              </p>
              <button className={styles.ctaPrimary} onClick={() => goTo(4)}>
                立即聆听声音 ▶
              </button>
            </div>
          </section>

          {/* Page 1: Inventor */}
          <section className={styles.page}>
            <div className={styles.pageInner}>
              <div className={styles.inventorGrid}>
                <div className={styles.inventorImageWrap}>
                  <div className={styles.inventorImageGlow} />
                  <div className={styles.inventorImage}><span>C</span></div>
                </div>
                <div className={styles.inventorContent}>
                  <p className={styles.sectionLabel}>✦ THE VISIONARY</p>
                  <h2 className={styles.inventorName}>Christopher Vila Monasterio</h2>
                  <p className={styles.inventorRole}>发明家 / 制琴师 · 2008 至今</p>
                  <p className={styles.inventorBio}>
                    2008 年在法国阿里埃日手工创造了 Cosmic Bow。属于口弦琴家族，是人类最早的弦乐器形态之一。
                    他开发了传统水平握持与创新"谐波勺"垂直握持两种演奏方式。
                  </p>
                  <div className={styles.inventorStats}>
                    <p className={styles.statNum}>100%<span className={styles.statLabel} style={{ marginLeft: '4ch', fontSize: '0.75rem' }}>手工制作</span></p>
                  </div>
                </div>
              </div>
              <div className={styles.partners}>
                <h3 className={styles.partnersTitle}>合作伙伴</h3>
                <div className={styles.partnersGrid}>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={styles.partnerCard}>
                      <div className={styles.partnerAvatar}><span>?</span></div>
                      <p className={styles.partnerName}>待更新</p>
                      <p className={styles.partnerRole}>合作伙伴</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Page 2: Origin */}
          <section className={styles.page}>
            <div className={styles.pageInner}>
              <div className={styles.originHeader}>
                <h2 className={styles.originTitle}>从传统到宇宙</h2>
                <div className={styles.originDivider} />
              </div>
              <div className={styles.originGrid}>
                <div className={styles.originCard}>
                  <span className={styles.originNum}>01 / THE ROOTS</span>
                  <h3>古老血统</h3>
                  <p>
                    宇宙弓起源于人类最古老的弦乐器——口弦弓。这种乐器形态存在于世界各地的古老文明中，
                    代表着人类最原始的音乐表达。它的振动直接与演奏者的身体共鸣，创造出独特的声学体验。
                  </p>
                </div>
                <div className={styles.originCard}>
                  <span className={styles.originNum}>02 / THE FUTURE</span>
                  <h3>现代进化</h3>
                  <p>
                    在 Christopher 的手中，古老的口弦弓经历了材料与工艺的蜕变。碳纤维弓身提供了更稳定的共鸣，
                    精密的调音系统让音高控制更加精确。每一把宇宙弓都是传统智慧与现代工艺的结晶。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Page 3: Technique */}
          <section className={styles.page}>
            <div className={styles.pageInner}>
              <p className={styles.sectionLabel}>THE MASTERY</p>
              <h2 className={styles.techTitle}>操控弦上的星辰</h2>
              <div className={styles.techGrid}>
                {techniques.map((tech, idx) => (
                  <div
                    key={tech.num}
                    className={`${styles.techCard} ${activeTech === idx ? styles.techCardActive : ''}`}
                    onMouseEnter={() => setActiveTech(idx)}
                  >
                    <span className={styles.techNum}>{tech.num}</span>
                    <span className={styles.techLabel}>{tech.label}</span>
                    <h4 className={styles.techCardTitle}>{tech.title}</h4>
                    <p className={styles.techDesc}>{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Page 4: Listen */}
          <section className={styles.page}>
            <div className={styles.pageInner}>
              <p className={styles.sectionLabel}>✦ LISTEN</p>
              <h2 className={styles.listenTitle}>聆听宇宙的弦音</h2>
              <p className={styles.listenDesc}>感受来自星辰的共鸣，体验宇宙弓独特的音色世界</p>
              <div className={styles.listenLayout}>
                <div className={styles.listenLeft}>
                  <h3 className={styles.videoPlayerTitle}>宇宙弓演奏欣赏</h3>
                  <div className={styles.videoPlayer}>
                    <div className={styles.videoDisplay}>
                      {videos[activeVideo].src ? (
                        <video
                          className={styles.videoEl}
                          controls
                          src={videos[activeVideo].src}
                          key={activeVideo}
                        />
                      ) : (
                        <div className={styles.videoPlaceholder}>
                          <span>视频即将上线</span>
                        </div>
                      )}
                    </div>
                    <div className={styles.videoTabs}>
                      {videos.map((v, idx) => (
                        <button
                          key={idx}
                          className={`${styles.videoTab} ${activeVideo === idx ? styles.videoTabActive : ''}`}
                          onClick={() => setActiveVideo(idx)}
                        >
                          {v.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={styles.listenRight}>
                  <h3 className={styles.listenRightTitle}>不同的宇宙弦音</h3>
                  <div className={styles.tuningGrid}>
                    <div className={styles.tuningCard}>
                      <div className={styles.tuningCardHeader}>
                        <p className={styles.tuningCardTitle}>优美</p>
                        <p className={styles.tuningCardSub}>Graceful</p>
                      </div>
                      <div className={styles.tuningCardImage}>
                        <span>图片预留</span>
                      </div>
                    </div>
                    <div className={styles.tuningCard}>
                      <div className={styles.tuningCardHeader}>
                        <p className={styles.tuningCardTitle}>宁静</p>
                        <p className={styles.tuningCardSub}>Serene</p>
                      </div>
                      <div className={styles.tuningCardImage}>
                        <span>图片预留</span>
                      </div>
                    </div>
                    <div className={styles.tuningCard}>
                      <div className={styles.tuningCardHeader}>
                        <p className={styles.tuningCardTitle}>明媚</p>
                        <p className={styles.tuningCardSub}>Radiant</p>
                      </div>
                      <div className={styles.tuningCardImage}>
                        <span>图片预留</span>
                      </div>
                    </div>
                    <div className={styles.tuningCard}>
                      <div className={styles.tuningCardHeader}>
                        <p className={styles.tuningCardTitle}>忧郁</p>
                        <p className={styles.tuningCardSub}>Melancholy</p>
                      </div>
                      <div className={styles.tuningCardImage}>
                        <span>图片预留</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.footerInfo}>
                <p>© 2026 COSMIC BOW BY CHRISTOPHER VILA MONASTERIO</p>
                <a href="https://cosmicbow.fr" target="_blank" rel="noopener noreferrer">COSMICBOW.FR</a>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* Dots Navigation */}
      <div className={styles.dots}>
        {pages.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${currentPage === idx ? styles.dotActive : ''}`}
            onClick={() => goTo(idx)}
            aria-label={pageLabels[idx]}
            title={pageLabels[idx]}
          />
        ))}
      </div>
    </div>
  )
}
