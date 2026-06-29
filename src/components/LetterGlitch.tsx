import { useRef, useEffect } from 'react'

type Props = {
  glitchColors?: string[]
  glitchSpeed?: number
  centerVignette?: boolean
  outerVignette?: boolean
  smooth?: boolean
}

const LetterGlitch = ({
  glitchColors = ['#5e4491', '#A476FF', '#241a38'],
  glitchSpeed = 33,
  centerVignette = false,
  outerVignette = true,
  smooth = true,
}: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationRef = useRef<number | null>(null)
  const letters = useRef<
    { char: string; color: string; targetColor: string; colorProgress: number }[]
  >([])
  const grid = useRef({ columns: 0, rows: 0 })
  const context = useRef<CanvasRenderingContext2D | null>(null)
  const lastGlitchTime = useRef(performance.now())

  const fontSize = 16
  const charWidth = 10
  const charHeight = 20

  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>,0123456789'.split('')

  const randChar = () => chars[Math.floor(Math.random() * chars.length)]
  const randColor = () => glitchColors[Math.floor(Math.random() * glitchColors.length)]

  const hexToRgb = (hex: string) => {
    const short = /^#?([a-f\d])([a-f\d])([a-f\d])$/i
    hex = hex.replace(short, (_m, r, g, b) => r + r + g + g + b + b)
    const res = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return res
      ? { r: parseInt(res[1], 16), g: parseInt(res[2], 16), b: parseInt(res[3], 16) }
      : null
  }

  const lerp = (
    s: { r: number; g: number; b: number },
    e: { r: number; g: number; b: number },
    f: number,
  ) =>
    `rgb(${Math.round(s.r + (e.r - s.r) * f)}, ${Math.round(
      s.g + (e.g - s.g) * f,
    )}, ${Math.round(s.b + (e.b - s.b) * f)})`

  const initLetters = (columns: number, rows: number) => {
    grid.current = { columns, rows }
    letters.current = Array.from({ length: columns * rows }, () => ({
      char: randChar(),
      color: randColor(),
      targetColor: randColor(),
      colorProgress: 1,
    }))
  }

  const draw = () => {
    if (!context.current || !canvasRef.current) return
    const ctx = context.current
    const { width, height } = canvasRef.current.getBoundingClientRect()
    ctx.clearRect(0, 0, width, height)
    ctx.font = `${fontSize}px monospace`
    ctx.textBaseline = 'top'
    letters.current.forEach((l, i) => {
      const x = (i % grid.current.columns) * charWidth
      const y = Math.floor(i / grid.current.columns) * charHeight
      ctx.fillStyle = l.color
      ctx.fillText(l.char, x, y)
    })
  }

  const resize = () => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return
    const dpr = window.devicePixelRatio || 1
    const rect = parent.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`
    context.current?.setTransform(dpr, 0, 0, dpr, 0, 0)
    initLetters(Math.ceil(rect.width / charWidth), Math.ceil(rect.height / charHeight))
    draw()
  }

  const update = () => {
    if (!letters.current.length) return
    const count = Math.max(1, Math.floor(letters.current.length * 0.05))
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * letters.current.length)
      const l = letters.current[idx]
      if (!l) continue
      l.char = randChar()
      l.targetColor = randColor()
      if (!smooth) {
        l.color = l.targetColor
        l.colorProgress = 1
      } else {
        l.colorProgress = 0
      }
    }
  }

  const smoothStep = () => {
    let redraw = false
    letters.current.forEach((l) => {
      if (l.colorProgress < 1) {
        l.colorProgress = Math.min(1, l.colorProgress + 0.05)
        const s = hexToRgb(l.color)
        const e = hexToRgb(l.targetColor)
        if (s && e) {
          l.color = lerp(s, e, l.colorProgress)
          redraw = true
        }
      }
    })
    if (redraw) draw()
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    context.current = canvas.getContext('2d')
    resize()

    const animate = () => {
      const now = performance.now()
      if (now - lastGlitchTime.current >= glitchSpeed) {
        update()
        draw()
        lastGlitchTime.current = now
      }
      if (smooth) smoothStep()
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    let t: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(t)
      t = setTimeout(() => {
        if (animationRef.current) cancelAnimationFrame(animationRef.current)
        resize()
        animate()
      }, 100)
    }
    window.addEventListener('resize', onResize)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      window.removeEventListener('resize', onResize)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glitchSpeed, smooth])

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#101010]">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {outerVignette && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(16,16,16,0)_60%,_rgba(16,16,16,1)_100%)]" />
      )}
      {centerVignette && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(0,0,0,0.8)_0%,_rgba(0,0,0,0)_60%)]" />
      )}
    </div>
  )
}

export default LetterGlitch
