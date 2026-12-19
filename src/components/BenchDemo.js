import { useEffect, useRef, useState } from 'react'
import { isEn } from '../i18n'
import './BenchDemo.css'

export function BenchDemo({ fallback }) {
  const en = isEn()
  const labels = en ? ['Side', 'From head'] : ['Сбоку', 'Со стороны головы']
  const phases = en ? ['Start', 'Lower', 'At chest', 'Press'] : ['Старт', 'Опускание', 'У груди', 'Жим вверх']
  const video = useRef(null)
  const resume = useRef({ time: 0, play: !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches })
  const [angle, setAngle] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [slow, setSlow] = useState(false)
  const [failed, setFailed] = useState(false)
  const [time, setTime] = useState(0)
  const phase = time < 0.32 || time >= 4.48 ? 0 : time < 2.5 ? 1 : time < 2.8 ? 2 : 3
  const play = el => {
    el.muted = true
    el.play().catch(() => { if (el === video.current) setPlaying(false) })
  }
  useEffect(() => {
    const el = video.current
    if (!el || !playing) return
    let frame
    const tick = () => {
      setTime(el.currentTime)
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [angle, playing])

  if (failed) return fallback
  return (
    <section className="bench-demo" aria-label={en ? 'Bench press demo' : 'Демонстрация жима лёжа'}>
      <div className="bench-views">
        {labels.map((label, i) => (
          <button key={i} aria-pressed={angle === i} onClick={() => {
            if (i === angle) return
            const el = video.current
            if (el.readyState) resume.current = { time: el.currentTime, play: !el.paused }
            el.pause()
            setPlaying(false)
            setAngle(i)
          }}>{label}</button>
        ))}
      </div>
      <video key={angle} ref={video} src={`/demo/bench-${angle}.mp4`} aria-label={labels[angle]}
        loop muted playsInline preload="auto" disablePictureInPicture
        onLoadedMetadata={({currentTarget: el}) => {
          el.playbackRate = slow ? 0.5 : 1
          el.currentTime = resume.current.time
          if (resume.current.play) play(el)
        }}
        onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)}
      />
      <div className="bench-controls">
        <button className="bench-toggle" aria-label={playing ? (en ? 'Pause' : 'Пауза') : (en ? 'Play' : 'Воспроизвести')}
          onClick={() => video.current.paused ? play(video.current) : video.current.pause()}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3l15 9-15 9z'}/>
          </svg>
        </button>
        <div className="bench-phase">
          <span>{phases[phase]}</span>
          <input type="range" min="0" max="4.76" step="0.04" value={Math.min(time,4.76)}
            aria-label={en ? 'Movement' : 'Фаза движения'} aria-valuetext={phases[phase]}
            onChange={event => {
              const value = Number(event.target.value)
              video.current.pause()
              video.current.currentTime = value
              setTime(value)
            }}/>
        </div>
        <button className="bench-speed" aria-label={en ? 'Half speed' : 'Замедлить вдвое'} aria-pressed={slow}
          onClick={() => { video.current.playbackRate = slow ? 1 : 0.5; setSlow(!slow) }}>
          {slow ? (en ? '0.5×' : '0,5×') : '1×'}
        </button>
      </div>
    </section>
  )
}
