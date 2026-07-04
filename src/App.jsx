import { useEffect, useRef, useState } from 'react'
import { images } from './images'

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}

function Reveal({ children, className = '', delay = 0 }) {
  const { ref, visible } = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`transition-all duration-[1400ms] ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function ParallaxImage({ src, alt, className = '', speed = 0.15, objectPosition = 'center' }) {
  const containerRef = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const windowH = window.innerHeight
      if (rect.bottom > 0 && rect.top < windowH) {
        const progress = (windowH - rect.top) / (windowH + rect.height)
        setOffset((progress - 0.5) * 60 * speed)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-100 ease-out will-change-transform"
        style={{
          transform: `translateY(${offset}px) scale(1.08)`,
          objectPosition,
        }}
      />
    </div>
  )
}

function EditorialImage({ src, alt, objectPosition = 'center' }) {
  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      style={{ objectPosition }}
    />
  )
}

function FlowArrow() {
  return (
    <div className="flex items-center justify-center py-3 sm:py-4">
      <p className="font-body text-gold-muted/60">↓</p>
    </div>
  )
}

function MaterialFlow() {
  const steps = ['Temple Flowers', 'Handcraft', 'Soy Wax', 'Handcrafted Candles']

  return (
    <div className="space-y-1">
      {steps.map((step, i) => {
        const isAccent = i === 0 || i === steps.length - 1
        return (
          <div key={step}>
            <p
              className={`font-display text-lg sm:text-xl md:text-2xl ${
                isAccent ? 'font-normal text-olive-dark' : 'font-light text-sage'
              }`}
            >
              {step}
            </p>
            {i < steps.length - 1 && <FlowArrow />}
          </div>
        )
      })}
    </div>
  )
}

function VerticalFlow({ steps }) {
  return (
    <div className="space-y-1">
      {steps.map((step, i) => (
        <div key={step}>
          <p className="font-display text-lg text-olive-dark sm:text-xl md:text-2xl">
            {step}
          </p>
          {i < steps.length - 1 && <FlowArrow />}
        </div>
      ))}
    </div>
  )
}

function TransformationColumn({ title, steps, align = 'left' }) {
  return (
    <div
      className={`flex flex-col ${
        align === 'right' ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
      } items-center text-center`}
    >
      <p className="font-body text-[10px] uppercase tracking-[0.35em] text-sage-muted">
        {title}
      </p>
      <div className="mt-8 sm:mt-10">
        <VerticalFlow steps={steps} />
      </div>
    </div>
  )
}

export default function App() {
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="font-body">
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-700 ${
          scrolled ? 'bg-ivory-50/90 backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 sm:py-6 md:px-12 md:py-8">
          <span
            className={`font-display text-xs tracking-[0.15em] transition-colors duration-700 sm:text-sm sm:tracking-[0.2em] ${
              scrolled ? 'text-sage' : 'text-white/90'
            }`}
          >
            <span className="opacity-60">a venture by</span>{' '}
            <span className="italic">Ivy Green</span>
          </span>
          <button
            className={`font-body text-[10px] uppercase tracking-[0.2em] transition-colors duration-700 sm:text-[11px] sm:tracking-[0.25em] ${
              scrolled
                ? 'text-olive-dark/60 hover:text-olive-dark'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Discover
          </button>
        </nav>
      </header>

      {/* Hero — unchanged */}
      <section className="relative min-h-[85svh] sm:min-h-screen">
        <div className="absolute inset-0">
          <ParallaxImage
            src={images.hero}
            alt="Marigold flowers offered at temples"
            className="h-full w-full"
            speed={0.2}
            objectPosition="center 40%"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-olive-dark/40 via-olive-dark/20 to-olive-dark/60" />
        </div>

        <div className="relative flex min-h-[85svh] flex-col items-center justify-end px-5 pb-20 text-center sm:min-h-screen sm:px-8 sm:pb-24 md:pb-32">
          <div
            className="max-w-3xl transition-all duration-[1800ms] ease-out"
            style={{
              opacity: heroLoaded ? 1 : 0,
              transform: heroLoaded ? 'translateY(0)' : 'translateY(32px)',
            }}
          >
            <h1 className="font-display text-[2rem] font-light leading-[1.15] tracking-tight text-ivory-50 sm:text-5xl md:text-6xl lg:text-7xl">
              Every flower has
              <br />
              <span className="italic">a second life.</span>
            </h1>
            <p
              className="mx-auto mt-6 max-w-md font-body text-sm font-light leading-relaxed text-ivory-100/70 sm:mt-8 md:text-base"
              style={{
                opacity: heroLoaded ? 1 : 0,
                transition: 'opacity 1.8s ease-out 0.4s',
              }}
            >
              Offered in devotion. Discarded by evening.
            </p>
            <button
              className="mt-10 border border-ivory-100/30 px-6 py-3 font-body text-[10px] uppercase tracking-[0.28em] text-ivory-50 transition-all duration-500 hover:border-gold-muted hover:text-gold-muted sm:mt-12 sm:px-8 sm:py-3.5 sm:text-[11px] sm:tracking-[0.3em]"
              style={{
                opacity: heroLoaded ? 1 : 0,
                transition: 'opacity 1.8s ease-out 0.7s',
              }}
            >
              Discover the Story
            </button>
          </div>

          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-8"
            style={{
              opacity: heroLoaded ? 0.5 : 0,
              transition: 'opacity 2s ease-out 1.2s',
            }}
          >
            <div className="flex flex-col items-center gap-3">
              <span className="font-body text-[10px] uppercase tracking-[0.3em] text-ivory-100/60">
                Scroll
              </span>
              <div className="h-10 w-px bg-gradient-to-b from-ivory-100/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* The Beginning */}
      <section className="bg-ivory-50 py-20 sm:py-30 md:py-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12">
          <Reveal>
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-sage">
              The Beginning
            </p>
          </Reveal>

          <div className="mt-12 grid gap-12 sm:mt-16 sm:gap-16 md:mt-24 md:grid-cols-2 md:gap-24">
            <Reveal delay={200}>
              <h2 className="font-display text-[1.75rem] font-light leading-snug text-olive-dark sm:text-4xl md:text-5xl">
                Temple flowers are offered
                <br />
                <span className="italic text-sage">with devotion.</span>
              </h2>
            </Reveal>

            <Reveal delay={400}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <EditorialImage
                  src={images.templeOffering}
                  alt="Hands placing marigold garlands at a temple"
                  objectPosition="center 35%"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ivory-50/20 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* By evening… */}
      <section className="relative bg-ivory-50 px-5 py-12 sm:px-8 sm:py-16 md:py-24">
        <Reveal>
          <div className="relative mx-auto aspect-[4/3] max-w-7xl overflow-hidden sm:aspect-[16/9] md:aspect-[21/9]">
            <EditorialImage
              src={images.flowersDiscarded}
              alt="Discarded temple flowers at day's end"
              objectPosition="center 55%"
            />
            <div className="absolute inset-0 bg-olive-dark/35" />
            <p className="absolute bottom-6 left-5 right-5 text-center font-display text-base italic leading-snug text-ivory-50/90 sm:bottom-10 sm:left-8 sm:right-8 sm:text-xl md:bottom-12 md:text-2xl">
              By evening, most of them are discarded.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Transformation — typography only */}
      <section className="bg-ivory-100 py-20 sm:py-30 md:py-40">
        <div className="mx-auto max-w-md px-5 text-center sm:px-8 md:px-12">
          <Reveal>
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-sage">
              Transformation
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-12 sm:mt-20 md:mt-28">
            <MaterialFlow />
          </Reveal>
        </div>
      </section>

      {/* Flowers becoming candles — narrative bridge */}
      <section className="bg-ivory-100 px-5 py-12 sm:px-8 sm:py-16 md:py-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/3] max-w-6xl overflow-hidden sm:aspect-[16/9]">
            <EditorialImage
              src={images.flowersToCandles}
              alt="Temple flowers becoming handcrafted candles"
              objectPosition="center center"
            />
          </div>
        </Reveal>
      </section>

      {/* Craft */}
      <section className="bg-ivory-50 py-20 sm:py-30 md:py-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12">
          <Reveal className="text-center">
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-sage">
              Craft
            </p>
            <h2 className="mt-6 font-display text-[1.75rem] font-light text-balance text-olive-dark sm:mt-8 sm:text-4xl md:text-5xl">
              Every candle begins with{' '}
              <span className="italic">a pair of hands.</span>
            </h2>
          </Reveal>

          <Reveal delay={200} className="mx-auto mt-12 max-w-5xl sm:mt-20 md:mt-24">
            <div className="grid gap-6 sm:grid-cols-2 sm:items-end sm:gap-8 md:gap-10">
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                <EditorialImage
                  src={images.artisanSorting}
                  alt="Artisan sorting marigold flowers"
                  objectPosition="center 40%"
                />
              </div>
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                <EditorialImage
                  src={images.craftHands}
                  alt="Artisan hands at work"
                  objectPosition="center 35%"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* One Product. Two Transformations — unchanged */}
      <section className="border-y border-olive-dark/5 bg-ivory-100 py-20 sm:py-30 md:py-40">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <Reveal className="text-center">
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-sage">
              One Product. Two Transformations.
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-12 sm:mt-20 md:mt-28">
            <div className="grid gap-12 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8">
              <TransformationColumn
                title="What the world discards"
                steps={['Temple Flowers', 'Waste', 'Beautiful Product']}
                align="left"
              />

              <div className="order-first px-4 text-center md:order-none">
                <p className="font-display text-xl italic text-olive-dark sm:text-2xl md:text-3xl">
                  Handcrafted
                  <br />
                  Candles
                </p>
              </div>

              <TransformationColumn
                title="What often goes unseen"
                steps={[
                  'Untapped Potential',
                  'Training',
                  'Meaningful Work',
                  'Independence',
                ]}
                align="right"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why candles? */}
      <section className="bg-ivory-200/50 py-20 sm:py-30 md:py-40">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8 md:px-12">
          <Reveal>
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-sage">
              The Product
            </p>
            <h2 className="mt-6 font-display text-[1.75rem] font-light leading-snug text-olive-dark sm:mt-8 sm:text-3xl md:text-4xl">
              Why candles?
            </h2>
            <p className="mx-auto mt-12 max-w-xl font-display text-xl italic leading-[1.65] text-olive-dark/85 sm:mt-14 sm:text-2xl sm:leading-[1.7] md:mt-16 md:text-3xl md:leading-[1.75] lg:text-4xl">
              A candle isn&apos;t the destination.
              <br />
              It is what makes meaningful work possible.
            </p>
          </Reveal>

          <Reveal delay={200} className="mx-auto mt-14 max-w-sm sm:mt-20 md:max-w-md">
            <div className="relative aspect-[4/3] overflow-hidden">
              <EditorialImage
                src={images.materialTexture}
                alt="Raw materials — wick, wax, or craft surface"
                objectPosition="center center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Community — quiet human moment */}
      <section className="bg-ivory-50 px-5 py-12 sm:px-8 sm:py-16 md:py-20">
        <Reveal>
          <div className="relative mx-auto aspect-[16/10] max-w-5xl overflow-hidden sm:aspect-[21/9]">
            <EditorialImage
              src={images.community}
              alt="Artisans at work together"
              objectPosition="center 40%"
            />
          </div>
        </Reveal>
      </section>

      {/* Mission — unchanged */}
      <section className="bg-ivory-50 py-20 sm:py-30 md:py-40">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8 md:px-12">
          <Reveal>
            <p className="font-body text-[10px] uppercase tracking-[0.4em] text-sage">
              The Mission
            </p>
            <p className="mt-10 font-display text-2xl font-light leading-relaxed text-olive-dark sm:mt-12 sm:text-3xl md:mt-16 md:text-4xl md:leading-relaxed">
              Meaningful work creates{' '}
              <span className="italic">independence.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Closing — last page */}
      <section
        className="relative flex min-h-[100svh] flex-col bg-[#3F4A38] text-[#FDFCFA]"
        style={{ backgroundColor: '#3F4A38' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(253,252,250,0.04),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25"
        />

        <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-28 sm:px-8 sm:py-32 md:px-12 md:py-36">
          <Reveal className="w-full max-w-4xl text-center">
            <p className="font-body text-[10px] uppercase tracking-[0.55em] text-[#F3EFE8]/45">
              Ivy Green
            </p>
            <h2 className="mt-10 font-display font-light sm:mt-12 md:mt-14">
              <span className="block text-lg tracking-[0.08em] text-[#F3EFE8]/65 sm:text-xl md:text-2xl">
                Something beautiful is
              </span>
              <span className="mt-3 block text-[clamp(2.75rem,11vw,6.5rem)] italic leading-[0.92] text-[#FDFCFA] sm:mt-4">
                growing here.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={500} className="mt-14 sm:mt-16 md:mt-20">
            <div className="mx-auto h-px w-16 bg-[#F3EFE8]/20" />
          </Reveal>

          <Reveal delay={700} className="mt-14 text-center sm:mt-16 md:mt-20">
            <p className="font-display text-[clamp(1.5rem,4vw,2.75rem)] font-light italic leading-snug text-[#F3EFE8]/80">
              The story continues...
            </p>
          </Reveal>

          <Reveal delay={1000} className="mt-12 sm:mt-14 md:mt-16">
            <p className="font-body text-[10px] uppercase tracking-[0.45em] text-[#F3EFE8]/55 transition-colors duration-500 hover:text-[#FDFCFA] sm:text-[11px] sm:tracking-[0.5em]">
              Stay Connected
            </p>
          </Reveal>
        </div>

        <footer className="relative border-t border-[#F3EFE8]/10">
          <div className="mx-auto px-5 py-10 text-center sm:px-8 sm:py-12 md:px-12">
            <p className="font-body text-[10px] tracking-[0.22em] text-[#F3EFE8]/35">
              A vision by Sakshi Pandey
            </p>
          </div>
        </footer>
      </section>
    </div>
  )
}
