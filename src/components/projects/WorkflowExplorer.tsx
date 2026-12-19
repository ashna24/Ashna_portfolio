"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Expand, Minus, Plus, X } from "lucide-react";
import { workflows } from "@/data/workflows";

type Workflow = (typeof workflows)[number];

function WorkflowPreview({ workflow }: { workflow: Workflow }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  const { src, title, width, height } = workflow;
  const image = { src, width, height, unoptimized: true, alt: `n8n workflow for ${title}` };
  const control = "grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40";

  return (
    <>
      <button
        type="button"
        className="group relative my-4 block w-full cursor-zoom-in rounded-2xl bg-neutral-900 p-1.5"
        aria-haspopup="dialog"
        aria-label={`View Full Workflow for ${title}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image {...image} loading="lazy" className="h-auto w-full rounded-xl" />
        <span className="mx-auto flex w-fit items-center gap-2 px-3 py-3 text-sm font-semibold text-white group-hover:underline">
          <Expand size={16} aria-hidden /> View Full Workflow
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setZoom(1)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-neutral-950 text-white open:flex open:flex-col"
      >
        <div className="flex items-center justify-end gap-2 p-3">
          <span className="mr-auto hidden pl-3 font-semibold sm:block">{title}</span>
          <button type="button" className={control} aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom / 2)}>
            <Minus aria-hidden />
          </button>
          <button type="button" className="min-h-11 cursor-pointer px-2" aria-label="Reset zoom" onClick={() => setZoom(1)}>
            Fit
          </button>
          <button type="button" className={control} aria-label="Zoom in" disabled={zoom === 16} onClick={() => setZoom(zoom * 2)}>
            <Plus aria-hidden />
          </button>
          <button type="button" className={control} aria-label="Close workflow" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </button>
        </div>
        <div tabIndex={0} role="region" aria-label="Workflow image" className="flex flex-1 overflow-auto overscroll-contain [container-type:size]">
          <Image
            {...image}
            className="m-auto h-auto max-w-none shrink-0 self-start"
            style={{ width: `min(${100 * zoom}cqw, ${100 * zoom * width / height}cqh)` }}
          />
        </div>
      </dialog>
    </>
  );
}

export default function WorkflowExplorer() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="mt-6 border-t border-ice pt-5">
      <button
        type="button"
        className="btn btn-primary cursor-pointer"
        aria-expanded={open}
        aria-controls="workflow-list"
        onClick={() => setOpen(!open)}
      >
        Explore Workflows
        <ChevronDown size={18} aria-hidden className={`motion-safe:transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div id="workflow-list" inert={!open}>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              {workflows.map((workflow, index) => (
                <article key={workflow.src} className="mt-6 rounded-3xl border border-ice bg-white/60 p-3 sm:p-6">
                  <p className="eyebrow">Workflow 0{index + 1}</p>
                  <h4 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{workflow.title}</h4>
                  <WorkflowPreview workflow={workflow} />
                  <div className="grid gap-5 text-sm leading-relaxed text-navy/85 md:grid-cols-[3fr_2fr] md:gap-8">
                    <p>{workflow.description}</p>
                    <div>
                      <h5 className="font-semibold text-navy">Technical highlights</h5>
                      <ul className="mt-1 list-disc pl-5 marker:text-cyan">
                        {workflow.highlights.map(item => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
