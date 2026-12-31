"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A silent looping preview that only loads and plays while it's on screen
 * (saves data and battery). Tapping play restarts it with sound and controls.
 */
export function SisterhoodVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string;
  label: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [watching, setWatching] = useState(false);
  const [failed, setFailed] = useState(false);

  // Preview: play when visible, pause when not (no autoplay for reduced motion).
  // Once the visitor is watching with sound, it only pauses when scrolled away.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const preview = !watching && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (preview) el.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [watching]);

  const watch = () => {
    const el = video.current;
    if (!el) return;
    setWatching(true);
    el.muted = false;
    el.loop = false;
    el.currentTime = 0;
    el.play().catch(() => {});
  };

  return (
    <div className="bg-background relative aspect-[335/470] w-full overflow-hidden lg:aspect-[1040/470]">
      {!failed && (
        <video
          ref={video}
          aria-label={label}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          controls={watching}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        />
      )}

      {!watching && (
        <button
          type="button"
          onClick={watch}
          disabled={failed}
          aria-label="Play video with sound"
          className="group absolute inset-0 grid place-items-center focus-visible:outline-none disabled:cursor-default"
        >
          <span className="group-focus-visible:outline-ink grid size-[6.25rem] place-items-center rounded-full bg-black/10 backdrop-blur-sm transition-[scale,background-color] duration-300 group-hover:scale-110 group-hover:bg-black/15 group-focus-visible:outline-2 group-focus-visible:outline-offset-4">
            <svg viewBox="0 0 24 24" className="fill-foreground ml-1.5 size-11" aria-hidden="true">
              <path d="M8 5.6v12.8a1.4 1.4 0 0 0 2.1 1.2l10.2-6.4a1.4 1.4 0 0 0 0-2.4L10.1 4.4A1.4 1.4 0 0 0 8 5.6Z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
