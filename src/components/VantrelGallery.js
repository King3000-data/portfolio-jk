'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import useReducedMotion from '@/lib/useReducedMotion';

// Real screenshots of the live Vantrel store and its admin, shown as a rotating gallery.
const slides = [
  { src: '/images/vantrel/storefront.webp', label: 'Storefront', path: 'store', pos: 'center 35%', alt: 'Vantrel storefront home page in dark mode with a tent hero photo' },
  { src: '/images/vantrel/admin.webp', label: 'Admin dashboard', path: 'admin', pos: 'left top', alt: 'Vantrel admin dashboard with revenue, orders and sales by category charts' },
  { src: '/images/vantrel/shop.webp', label: 'Shop and filters', path: 'store/shop', pos: 'left top', alt: 'Vantrel shop page with category, color and size filters and product photos' },
  { src: '/images/vantrel/product.webp', label: 'Product page', path: 'store/product', pos: 'center top', alt: 'Vantrel product page for an ankle boot with color, size and add to bag' },
  { src: '/images/vantrel/mobile.webp', label: 'Mobile', path: 'store · mobile', pos: 'center', alt: 'Vantrel store on two phones: the home page and a product page' },
];

const DURATION = 4200;
const ease = [0.22, 1, 0.36, 1];

export default function VantrelGallery() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15% 0px -15% 0px' });
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const startX = useRef(null);

  const go = useCallback((i) => setIndex((i + slides.length) % slides.length), []);
  const playing = !reduce && inView && !hold;
  const slide = slides[index];

  const onPointerDown = (e) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  };

  return (
    <div
      ref={ref}
      className="relative h-full bg-[#070b0a] p-2.5 sm:p-3"
      role="region"
      aria-roledescription="carousel"
      aria-label="Vantrel screenshots"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      onKeyDown={onKeyDown}
    >
      {/* Soft brand glow and a faint grid behind the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(60% 70% at 15% 0%, rgba(52,160,116,0.35), transparent 70%), radial-gradient(50% 60% at 100% 100%, rgba(204,110,40,0.28), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:22px_22px]"
      />

      {/* Gradient hairline border */}
      <div className="relative h-full rounded-xl bg-gradient-to-br from-emerald-300/60 via-white/10 to-orange-300/50 p-px shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[11px] bg-[#0b0f0e]">
          {/* Browser bar */}
          <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/55">
              vantrel / <span className="text-white/85">{slide.path}</span>
            </span>
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-300/90">
              <span className="relative flex size-1.5">
                {!reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300/70" />}
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
              </span>
              Live
            </span>
          </div>

          {/* Slides */}
          <div
            className="relative flex-1 touch-pan-y select-none"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={slide.src}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: reduce ? 0.2 : 0.8, ease }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1 }}
                  animate={playing ? { scale: 1.045 } : { scale: 1 }}
                  transition={{ duration: DURATION / 1000 + 1, ease: 'linear' }}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    draggable={false}
                    sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 32vw"
                    className="object-cover"
                    style={{ objectPosition: slide.pos }}
                    priority={index === 0}
                  />
                </motion.div>
                {/* Light sweep on each change */}
                {!reduce && (
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    initial={{ x: '0%' }}
                    animate={{ x: '520%' }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Preload the next slide so changes are instant */}
            <Image
              src={slides[(index + 1) % slides.length].src}
              alt=""
              aria-hidden
              width={8}
              height={5}
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 32vw"
              className="pointer-events-none absolute size-0 opacity-0"
            />
          </div>

          {/* Caption and progress */}
          <div className="flex h-8 shrink-0 items-center gap-3 border-t border-white/10 bg-white/[0.03] px-3">
            <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-white/90" aria-live={playing ? 'off' : 'polite'}>
              <span className="text-emerald-300">{String(index + 1).padStart(2, '0')}</span>
              <span className="text-white/40"> / {String(slides.length).padStart(2, '0')}</span>
              <span className="ml-2">{slide.label}</span>
            </p>
            <div className="ml-auto flex w-2/5 max-w-40 gap-1">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${s.label}`}
                  aria-current={i === index}
                  className="group/seg relative h-6 flex-1 cursor-pointer"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/20 transition-colors group-hover/seg:bg-white/35">
                    {i < index && <span className="absolute inset-0 bg-white/70" />}
                    {i === index && (
                      <span
                        key={`${index}-${reduce ? 'r' : 'a'}`}
                        className="absolute inset-0 origin-left bg-gradient-to-r from-emerald-300 to-orange-300"
                        style={
                          reduce
                            ? undefined
                            : {
                                animation: `vantrel-progress ${DURATION}ms linear forwards`,
                                animationPlayState: playing ? 'running' : 'paused',
                              }
                        }
                        onAnimationEnd={() => go(index + 1)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
