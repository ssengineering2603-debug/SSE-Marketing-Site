"use client";

import Image from "next/image";
import { useRef } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CloseIcon } from "@/components/ui/Icons";

const poster = "/videos/workshop-floor.webp";

export function WorkshopFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function openFilm() {
    dialog.current?.showModal();
    // Native playback controls remain available if the browser blocks play.
    video.current?.play().catch(() => {});
  }

  return (
    <>
      <div className="on-dark relative isolate flex min-w-0 flex-col overflow-hidden rounded-panel bg-ink text-white sm:min-h-[390px] sm:justify-center lg:min-h-[424px] xl:min-h-[460px]">
        <div className="relative h-52 sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[55%]">
          <Image
            src={poster}
            alt="An operator at the grinding machine in the SSE workshop"
            fill
            sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-[50%_52%]"
          />
          <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/20 to-transparent sm:block" />
        </div>
        <div className="z-10 p-6 sm:w-[59%] sm:p-8 xl:p-11">
          <Eyebrow tone="dark">Faridabad workshop</Eyebrow>
          <h2 id="workshop-title" className="display mt-4 text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold !leading-[0.98]">
            On the workshop floor.
          </h2>
          <p className="mt-4 max-w-xs text-base leading-relaxed text-on-dark">
            See the machinery we use to make hydraulic components and aftermarket parts.
          </p>
          <button
            type="button"
            onClick={openFilm}
            aria-haspopup="dialog"
            className="group mt-6 inline-flex min-h-12 items-center gap-3 whitespace-nowrap rounded-full font-bold text-white after:absolute after:inset-x-0 after:top-0 after:h-52 sm:mt-8 sm:after:inset-y-0 sm:after:left-auto sm:after:h-auto sm:after:w-[55%]"
          >
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent text-ink transition-transform group-hover:scale-105 group-active:scale-95 motion-reduce:transform-none">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2v12l9-6z" /></svg>
            </span>
            Watch film
            <span aria-label="36 seconds" className="border-l border-white/30 pl-3 font-mono text-xs font-medium tabular-nums text-on-dark">0:36</span>
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Inside the SSE workshop"
        onClose={() => video.current?.pause()}
        onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}
        className="on-dark m-auto max-h-[94dvh] max-w-[94vw] overflow-hidden rounded-card bg-ink text-white backdrop:bg-ink/85"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-1">
          <p className="text-sm font-semibold">Inside the SSE workshop</p>
          <button type="button" aria-label="Close workshop film" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-full hover:text-accent">
            <CloseIcon size={20} />
          </button>
        </div>
        <video
          ref={video}
          controls
          playsInline
          preload="none"
          poster={poster}
          aria-label="Machinery in the Faridabad workshop"
          className="mx-auto block aspect-[9/16] h-auto max-h-[calc(94dvh-3.25rem)] w-auto max-w-full bg-ink"
        >
          <source src="/videos/sse-workshop.mp4" type="video/mp4" />
          <a href="/videos/sse-workshop.mp4">Download the workshop film</a>
        </video>
      </dialog>
    </>
  );
}
