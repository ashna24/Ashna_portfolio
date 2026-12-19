"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";

export default function LexDemo({ url, label }: { url: string; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setPlaying(true);
        }}
        className="group flex w-full cursor-pointer flex-wrap items-center justify-center gap-4"
      >
        <span className="relative aspect-video min-w-40 flex-1 overflow-hidden rounded-xl border border-ice shadow-sm">
          <Image
            src="/lex-demo.jpg"
            alt=""
            fill
            sizes="(max-width: 1023px) 80vw, 320px"
            className="scale-115 object-cover object-[center_35%] transition-transform motion-safe:group-hover:scale-120"
          />
        </span>
        <span className="btn btn-primary">
          <Play size={16} fill="currentColor" aria-hidden /> {label}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Lex application demo"
        onClose={() => setPlaying(false)}
        className="fixed inset-0 m-auto w-[min(94vw,960px,calc(170dvh_-_128px))] overflow-hidden rounded-2xl border border-ice bg-pearl text-navy shadow-2xl backdrop:bg-navy/65 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between px-3 py-2">
          <a href={url} target="_blank" rel="noopener noreferrer" className="px-2 text-sm font-semibold hover:underline">
            Lex on YouTube
          </a>
          <button
            type="button"
            aria-label="Close demo"
            onClick={() => dialog.current?.close()}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-silver"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        {playing && (
          <iframe
            title="Lex AI Legal Document Analyser demo"
            src={`https://www.youtube-nocookie.com/embed${new URL(url).pathname}?autoplay=1&playsinline=1`}
            className="aspect-video w-full bg-navy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </dialog>
    </>
  );
}
