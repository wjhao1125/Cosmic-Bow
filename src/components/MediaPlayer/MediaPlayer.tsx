import { useRef, useState } from 'react'
import styles from './MediaPlayer.module.css'

interface Props {
  title: string
  audioUrl?: string
  videoUrl?: string
}

export default function MediaPlayer({ title, audioUrl, videoUrl }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)

  function togglePlay() {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  function handleTimeUpdate() {
    const audio = audioRef.current
    if (!audio) return
    setCurrentTime(audio.currentTime)
    setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0)
  }

  function handleLoadedMetadata() {
    const audio = audioRef.current
    if (!audio) return
    setDuration(audio.duration)
  }

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current
    if (!audio) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percent = x / rect.width
    audio.currentTime = percent * audio.duration
  }

  function handleEnded() {
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
  }

  function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const hasAudio = !!audioUrl
  const hasVideo = !!videoUrl

  return (
    <div className={styles.player}>
      {hasVideo && (
        <div className={styles.videoSection}>
          <h3 className={styles.label}>演奏视频</h3>
          <video
            className={styles.video}
            controls
            src={videoUrl}
            aria-label={`${title}演奏视频`}
          />
        </div>
      )}

      {hasAudio && (
        <div className={styles.audioSection}>
          <h3 className={styles.label}>音频试听</h3>
          <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={handleEnded}
            aria-label={`${title}音频`}
          />
          <div className={styles.controls}>
            <button
              className={styles.playBtn}
              onClick={togglePlay}
              aria-label={isPlaying ? '暂停' : '播放'}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            <div
              className={styles.progressWrapper}
              onClick={handleSeek}
              role="slider"
              aria-label="播放进度"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={0}
            >
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
              </div>
            </div>
            <span className={styles.time}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      )}

      {!hasAudio && !hasVideo && (
        <div className={styles.placeholder}>
          <div className={styles.placeholderIcon}>🎵</div>
          <p>音视频内容即将上线</p>
          <p className={styles.placeholderHint}>
            你可以将音频文件放入 public/audio/ 目录，视频放入 public/video/ 目录
          </p>
        </div>
      )}
    </div>
  )
}
