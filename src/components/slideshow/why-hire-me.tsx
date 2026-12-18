"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { HighlightedText } from "@/components/ui/highlighted-text";
import { slides, slideshowConfig } from "@/data/whyHireMe";
import { SlideVisual } from "./visuals";

const pad = (n: number) => String(n).padStart(2, "0");

export function WhyHireMeSlideshow() {
  const reduce = useReducedMotion();
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const count = slides.length;

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + count) % count, Math.sign(step)]),
    [count],
  );
  const goTo = (n: number) => setState(([i]) => [n, n >= i ? 1 : -1]);

  // Arrow keys work while the slideshow is focused, or on screen with nothing else focused.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => (visible.current = e.intersectionRatio >= 0.5), {
      threshold: [0, 0.5, 1],
    });
    observer.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const active = document.activeElement;
      const inside = active !== null && el.contains(active);
      const idle = active === null || active === document.body;
      if (!inside && !(idle && visible.current)) return;
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [go]);

  const autoplay = slideshowConfig.autoplay && !reduce && count > 1;
  const playing = autoplay && !paused && !hovering;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(1), slideshowConfig.autoplayIntervalMs);
    return () => clearTimeout(t);
  }, [playing, index, go]);

  if (count === 0) return null;
  const slide = slides[Math.min(index, count - 1)];
  const offset = reduce ? 0 : 48;
  const control = "grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent";
  const highlights = [
    "LightGBM",
    "XGBoost",
    "CNNs",
    "LSTMs",
    "TCNs",
    "Hidden Markov Models",
    "research-driven",
    "GANs",
    "conditional GANs",
    "diffusion",
    "conditional diffusion",
    "data-leakage",
    "evaluation flaws",
    "LangGraph",
    "LLMs",
    "market regime detection",
    "RAG",
    "RAG pipelines",
    "agentic workflows",
    "topic modeling",
    "semantic search",
    "Python",
    "cybersecurity",
    "agentic AI",
  ];

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Why Hire Me slideshow"
      tabIndex={0}
      className="overflow-hidden rounded-[2rem] border border-line bg-card"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div role="progressbar" aria-label="Slide progress" aria-valuemin={1} aria-valuemax={count} aria-valuenow={index + 1} className="h-0.5 bg-line">
        <div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${((index + 1) / count) * 100}%` }} />
      </div>

      <div aria-live={playing ? "off" : "polite"}>
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * offset }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -offset }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="grid min-h-[34rem] cursor-grab touch-pan-y gap-8 p-6 active:cursor-grabbing sm:p-12 md:min-h-[26rem] md:grid-cols-[1.5fr_1fr] md:items-center"
          >
            <div>
              <p className="eyebrow">Slide {pad(index + 1)}</p>
              <h3 className="mt-5 text-2xl leading-snug font-medium tracking-tight sm:text-4xl">
                <HighlightedText text={slide.heading} highlights={highlights} />
              </h3>
              <p className="mt-5 max-w-xl text-muted">
                <HighlightedText text={slide.description} highlights={highlights} />
              </p>
              {slide.supportingPoints.length > 0 && (
                <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-muted">
                  {slide.supportingPoints.map((p, i) => (
                    <li key={i}>
                      <HighlightedText text={p} highlights={highlights} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="hidden md:block">
              <SlideVisual type={slide.visualType} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-5 sm:px-12">
        <p className="font-mono text-sm text-muted">
          <span className="text-ink">{pad(index + 1)}</span> / {pad(count)}
        </p>
        <div className="order-last flex w-full justify-center sm:order-none sm:w-auto">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className="group px-1.5 py-3"
            >
              <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-accent" : "w-1.5 bg-muted/50 group-hover:bg-muted"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {autoplay && (
            <button type="button" className={control} onClick={() => setPaused(!paused)} aria-label={paused ? "Start autoplay" : "Pause autoplay"}>
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
          )}
          <button type="button" className={control} onClick={() => go(-1)} aria-label="Previous slide">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" className={control} onClick={() => go(1)} aria-label="Next slide">
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}