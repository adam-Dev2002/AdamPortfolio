import { useEffect, useRef, useState } from 'react'
import { Play } from '@/components/slab'

export default function ProjectVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    return () => { video?.pause() }
  }, [])

  return (
    <div className="portfolio-video__frame local-demo-player">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        aria-label={`${title} demo video`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        Your browser does not support video playback.
      </video>
      {!playing && <button className="local-demo-player__play" onClick={() => { void videoRef.current?.play().catch(() => {}) }} aria-label={`Play ${title} video`}><Play size={28} weight="fill" aria-hidden="true" /></button>}
    </div>
  )
}
