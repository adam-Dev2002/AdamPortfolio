import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowUpRight, Play, X, YoutubeLogo } from '@/components/slab'
import ImageLightbox from './ImageLightbox'
import ProjectVideo from './ProjectVideo'
import type { PortfolioProject } from '@/data/portfolio'
import { SCROLLER_ID } from '@/hooks/useLenis'

export default function ProjectPreview({ project, initialVideo = false, onClose }: { project: PortfolioProject; initialVideo?: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const fullscreenTriggerRef = useRef<HTMLButtonElement | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const gallery = project.gallery ?? [{ src: project.imageSrc!, alt: project.imageAlt ?? project.title, label: project.videoSrc || project.videoId ? 'Demo video' : 'Preview', videoId: project.videoId, videoSrc: project.videoSrc }]
  const videoFrame = gallery.findIndex(image => image.videoSrc || image.videoId)
  const [frame, setFrame] = useState(() => initialVideo ? Math.max(0, videoFrame) : 0)
  const activeFrame = gallery[frame]
  const isVideo = Boolean(activeFrame.videoSrc || activeFrame.videoId)
  const isOverview = activeFrame.label === 'Overview'
  const previewWidth = isOverview ? undefined : activeFrame.previewWidth ?? project.previewWidth
  const isPhoneScreen = project.title === 'Restaurant App' && !isOverview

  const selectFrame = (index: number) => {
    setFrame(index)
    stageRef.current?.scrollTo({ top: 0, left: 0 })
  }

  useEffect(() => {
    const dialog = dialogRef.current!
    const trigger = document.activeElement as HTMLElement | null
    const panel = document.getElementById(SCROLLER_ID)
    const root = document.documentElement
    const rootOverflow = root.style.overflow
    const rootBehavior = root.style.scrollBehavior
    const bodyPosition = document.body.style.position
    const bodyTop = document.body.style.top
    const bodyWidth = document.body.style.width
    const mobile = window.innerWidth < 1100
    const scrollY = window.scrollY
    const bodyOverflow = document.body.style.overflow
    const panelOverflow = panel?.style.overflow
    document.body.style.overflow = 'hidden'
    root.style.overflow = 'hidden'
    root.style.scrollBehavior = 'auto'
    if (mobile) {
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
    }
    if (panel) panel.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = bodyOverflow
      document.body.style.position = bodyPosition
      document.body.style.top = bodyTop
      document.body.style.width = bodyWidth
      root.style.overflow = rootOverflow
      if (panel) panel.style.overflow = panelOverflow ?? ''
      if (mobile) window.scrollTo({ top: scrollY, behavior: 'instant' })
      root.style.scrollBehavior = rootBehavior
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`project-preview${fullscreen ? ' project-preview--fullscreen' : ''}`}
      aria-labelledby="preview-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      data-lenis-prevent
    >
      <div className="project-preview__panel" style={{ display: fullscreen ? 'none' : undefined }}>
        <header className="project-preview__header">
          <button className="preview-control" onClick={onClose} autoFocus><ArrowLeft size={18} /> Back</button>
          <h2 id="preview-title">{project.title}</h2>
          <button className="preview-control preview-control--icon" onClick={onClose} aria-label="Close preview"><X size={20} /></button>
        </header>
        <div className="project-preview__toolbar">
          <div className="project-preview__tabs" aria-label="Project views">
            {gallery.map((image, index) => (
              <button key={image.src} className={`preview-control${image.videoSrc || image.videoId ? ' preview-control--video' : ''}`} aria-pressed={frame === index} onClick={() => selectFrame(index)}>{(image.videoSrc || image.videoId) && <Play size={14} weight="fill" aria-hidden="true" />}{image.label}</button>
            ))}
          </div>
          {!isVideo && (
            <>
              <button className="preview-control" onClick={event => { fullscreenTriggerRef.current = event.currentTarget; setFullscreen(true) }}>Open fullscreen</button>
              <span className="project-preview__pan-hint">Click the image to open fullscreen</span>
            </>
          )}
        </div>
        <div ref={stageRef} tabIndex={0} role="region" aria-label="Scrollable project preview" className={`project-preview__stage${isOverview ? ' project-preview__stage--overview' : ''}${isPhoneScreen ? ' project-preview__stage--phone' : ''}${isVideo ? ' project-preview__stage--video' : ''}`}>
          {activeFrame.videoSrc ? (
            <ProjectVideo key={activeFrame.videoSrc} src={activeFrame.videoSrc} poster={activeFrame.src} title={project.title} />
          ) : activeFrame.videoId ? (
            <div className="portfolio-video__frame">
              <iframe src={`https://www.youtube-nocookie.com/embed/${activeFrame.videoId}`} title={`${project.title} project demo`} referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
          ) : (
            <div className="project-preview__image" style={{ width: previewWidth ? `${previewWidth}px` : '100%', maxWidth: isPhoneScreen ? '600px' : undefined }}>
              <button className="project-preview__open-image" aria-label={`Open ${activeFrame.label} image fullscreen`} onClick={event => { fullscreenTriggerRef.current = event.currentTarget; setFullscreen(true) }}>
                <img src={activeFrame.src} alt={activeFrame.alt} />
              </button>
            </div>
          )}
        </div>
        <footer className="project-preview__footer">
          {isOverview ? (
            <div className="project-preview__copy">
              <h3>About this project</h3>
              <p>{project.details}</p>
              <details className="project-preview__technical">
                <summary>How it works</summary>
                <p>{project.technicalDetails}</p>
              </details>
              {activeFrame.caption && <p className="project-preview__caption">{activeFrame.caption}</p>}
            </div>
          ) : <p>{activeFrame.caption ?? project.details}</p>}
          {(project.external || project.sourceHref || videoFrame >= 0) && <div className="project-preview__links">
            {videoFrame >= 0 && !isVideo && <button className="preview-control preview-control--video" onClick={() => selectFrame(videoFrame)}><Play size={15} weight="fill" aria-hidden="true" />Watch demo</button>}
            {!activeFrame.videoSrc && activeFrame.videoId && <a className="preview-control preview-control--video" href={`https://www.youtube.com/watch?v=${activeFrame.videoId}`} target="_blank" rel="noopener noreferrer"><YoutubeLogo size={17} weight="fill" aria-hidden="true" />Open on YouTube<ArrowUpRight size={16} /></a>}
            {project.external && <a className="preview-control" href={project.href} target="_blank" rel="noopener noreferrer">{project.linkLabel}<ArrowUpRight size={16} /></a>}
            {project.sourceHref && <a className="preview-control" href={project.sourceHref} target="_blank" rel="noopener noreferrer">GitHub source<ArrowUpRight size={16} /></a>}
          </div>}
        </footer>
      </div>
      {fullscreen && <ImageLightbox src={activeFrame.src} alt={activeFrame.alt} title={`${project.title} · ${activeFrame.label}`} returnFocus={fullscreenTriggerRef.current} onClose={() => setFullscreen(false)} />}
    </dialog>,
    document.body,
  )
}
