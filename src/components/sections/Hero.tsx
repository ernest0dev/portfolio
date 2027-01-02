"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface HeroVideoProps {
  src: string;
  title: string;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function HeroVideo({ src, title }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !inView) return;
    if (reduced) {
      el.pause();
      return;
    }
    const playPromise = el.play();
    if (playPromise) {
      playPromise.catch(() => setFailed(true));
    }
  }, [inView, reduced]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-slate/20"
    >
      {!loaded && !failed && (
        <div
          className="absolute inset-0 flex items-center justify-center motion-reduce:animate-none"
          aria-hidden="true"
        >
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-mint border-t-transparent motion-reduce:animate-none" />
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center text-caption text-secondary-text">
          Vista previa no disponible
        </div>
      )}
      {inView && (
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          onLoadedData={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-normal ease-out motion-reduce:transition-none",
            loaded ? "opacity-100" : "opacity-0"
          )}
          aria-label={title}
        />
      )}
    </div>
  );
}

const VIDEOS = [
  { src: "/videos/hero/hero_corazon_acelerado.mp4", title: "Corazón acelerado" },
  { src: "/videos/hero/hero_igualmente.mp4", title: "Igualmente" },
  { src: "/videos/hero/hero_zulia.mp4", title: "Zulia" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-container px-5 py-12 md:px-6 md:py-20"
    >
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
        <div className="flex flex-col gap-6">
          <h1
            id="hero-title"
            className="text-hero font-semibold leading-tight text-text"
          >
            ernestodev
          </h1>
          <p className="text-lead text-secondary-text">
            Producción audiovisual y creación de contenido con criterio de marketing.
            <span className="sr-only"> (texto provisional)</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-text transition-colors duration-fast ease-out hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Ver proyectos
              <span className="sr-only"> (enlace provisional)</span>
            </a>
            <a
              href="#"
              className="inline-flex h-11 items-center justify-center rounded-md border border-border px-6 text-base font-medium text-text transition-colors duration-fast ease-out hover:bg-slate/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Contactar
              <span className="sr-only"> (enlace provisional)</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2">
          {VIDEOS.map((video) => (
            <HeroVideo key={video.src} src={video.src} title={video.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
