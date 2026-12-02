import { useEffect, useRef } from 'react'

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    const play = () => video.play().catch(() => {})
    play()

    video.addEventListener('loadeddata', play)
    video.addEventListener('canplay', play)
    video.addEventListener('ended', play)
    video.addEventListener('pause', play)
    video.addEventListener('stalled', play)
    document.addEventListener('visibilitychange', play)
    window.addEventListener('pointerdown', play, { once: true })

    return () => {
      video.removeEventListener('loadeddata', play)
      video.removeEventListener('canplay', play)
      video.removeEventListener('ended', play)
      video.removeEventListener('pause', play)
      video.removeEventListener('stalled', play)
      document.removeEventListener('visibilitychange', play)
      window.removeEventListener('pointerdown', play)
    }
  }, [])

  return (
    <main className="app-shell">
      <article className="digital-card" aria-label="Tarjeta digital de Juan Esteban Hincapié Rivera">
        <section className="hero" aria-label="Medellín Next 2026">
          <video
            ref={videoRef}
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/assets/medellin-next-background-poster.jpg"
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback"
            tabIndex={-1}
            aria-hidden="true"
          >
            <source src="/assets/medellin-next-background.mp4" type="video/mp4" />
          </video>
          <img
            className="medellin-next-logo"
            src="/assets/b2468.svg"
            alt="Medellín Next"
            width="171"
            height="76"
          />
        </section>

        <section className="profile-sheet">
          <div className="profile-photo" aria-hidden="true">
            <img src="/assets/07a31.png" alt="" />
          </div>

          <h1>Juan Esteban Hincapié Rivera</h1>
          <p className="role pt-[0px]">
            <span className="fg-inline-bold">ERCO Energy</span>
          </p>
          <p className="statement">Startup TOP 5 de Medellín Next 2026.</p>

          <div className="main-actions">
            <a
              className="pill-button pill-primary"
              href="mailto:jhincapie@erco.energy"
              aria-label="Enviar correo a Juan Esteban Hincapié Rivera"
            >
              Correo electrónico
            </a>
            <a
              className="pill-button pill-secondary"
              href="tel:+573175168368"
              aria-label="Llamar a Juan Esteban Hincapié Rivera al 317 516 8368"
            >
              Teléfono
            </a>
          </div>

          <p className="more-copy">
            Si quieres conocer más, visita{' '}
            <a href="https://erco.energy/co" target="_blank" rel="noreferrer">
              https://erco.energy/co
            </a>
          </p>

          <img
            className="ruta-brand"
            src="/assets/0bdfb.svg"
            alt="Ruta N Medellín"
            width="109.07"
            height="57.26"
          />
        </section>
      </article>
    </main>
  )
}
