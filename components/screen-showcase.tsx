"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import type { CaseStudyImage, ScreenShowcasePresentation } from "@/data/case-studies/types";
import styles from "./screen-showcase.module.css";

type Panel = ScreenShowcasePresentation["panels"][number];

function ShowcasePanel({ panel, image, index }: { panel: Panel; image: CaseStudyImage; index: number }) {
  const { crop } = panel;
  const ref = useRef<HTMLDivElement>(null);
  const [connectors, setConnectors] = useState<{ path: string; x: number; y: number }[]>([]);
  useEffect(() => {
    const root = ref.current;
    if (!root || !panel.notes?.length) return;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = root.getBoundingClientRect();
        const visual = root.querySelector("[data-frame]")!.getBoundingClientRect();
        const screen = root.querySelector("[data-screen-viewport]")!.getBoundingClientRect();
        const notes = [...root.querySelectorAll("[data-screen-note]")];
        setConnectors(notes.flatMap((note, i) => {
          const target = note.getBoundingClientRect();
          if (target.left < visual.right + 20) return [];
          const x = visual.right - bounds.left + 4;
          const y = screen.top - bounds.top + screen.height * (panel.notes![i].anchor ?? (i + 1) / (notes.length + 1));
          const endX = target.left - bounds.left;
          const endY = target.top - bounds.top + 26;
          const curve = (endX - x) * 0.55;
          return [{ x, y, path: `M${x} ${y} C${x + curve} ${y}, ${endX - curve} ${endY}, ${endX} ${endY}` }];
        }));
      });
    });
    observer.observe(root);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [panel]);
  return (
    <div ref={ref} className={`${styles.panel} ${panel.notes?.length ? styles.annotated : ""}`} data-screen-panel={panel.id}>
      <div className={styles.visual}>
        <div className={panel.frame === "phone" ? styles.phone : styles.component} data-frame={panel.frame}>
          {panel.frame === "phone" && <span className={styles.speaker} aria-hidden="true" />}
          <div
            className={`${styles.viewport} ${panel.scrollable ? styles.scrollViewport : ""}`}
            data-screen-viewport
            style={{ aspectRatio: panel.scrollable ? "390 / 844" : `${crop.width} / ${crop.height}` }}
            tabIndex={panel.scrollable ? 0 : undefined}
            role={panel.scrollable ? "region" : undefined}
            aria-label={panel.scrollable ? `${panel.title} — scroll to view the full screen` : undefined}
          >
            <div className={styles.screenContent} style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>
              <Image
                className={styles.source}
                src={image.src}
                alt={`${panel.title} ${panel.frame === "phone" ? "screen" : "component"}`}
                width={image.width}
                height={image.height}
                sizes="(max-width: 760px) 1200px, 1920px"
                unoptimized={image.width > 2000}
                style={{
                  width: `${image.width / crop.width * 100}%`,
                  left: `${-crop.x / crop.width * 100}%`,
                  top: `${-crop.y / crop.height * 100}%`,
                }}
              />
              {panel.annotationMasks?.map((mask, i) => (
                <span key={i} aria-hidden="true" className={styles.annotationMask} style={{
                  left: `${(mask.x - crop.x) / crop.width * 100}%`,
                  top: `${(mask.y - crop.y) / crop.height * 100}%`,
                  width: `${mask.width / crop.width * 100}%`,
                  height: `${mask.height / crop.height * 100}%`,
                  backgroundColor: mask.color ?? "#fff",
                }} />
              ))}
            </div>
          </div>
          {panel.frame === "phone" && <span className={styles.homeIndicator} aria-hidden="true" />}
        </div>
      </div>
      <div className={styles.caption}>
        <p className={styles.panelTitle}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{panel.title}</p>
        {panel.description && <p className={styles.panelDescription}>{panel.description}</p>}
        {panel.scrollable && <p className={styles.scrollHint}>Scroll inside the phone to explore the full screen.</p>}
        {panel.notes && (
          <ul className={styles.notes}>
            {panel.notes.map((note, i) => (
              <li key={note.title} data-screen-note>
                <span className={styles.noteNumber} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div><strong>{note.title}</strong><p>{note.text}</p></div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {connectors.length > 0 && <svg className={styles.noteConnectors} aria-hidden="true">{connectors.map((connector, i) => <g key={i}><path d={connector.path} /><circle cx={connector.x} cy={connector.y} r="3" /></g>)}</svg>}
    </div>
  );
}

function SequenceConnector({ label }: { label?: string }) {
  return (
    <div className={styles.sequenceConnector}>
      <span className={styles.connectorLine} aria-hidden="true" />
      <ArrowRight className={styles.horizontalArrow} size={20} aria-hidden="true" />
      <ArrowDown className={styles.verticalArrow} size={20} aria-hidden="true" />
      {label && <span className={styles.connectorLabel}>{label}</span>}
    </div>
  );
}

function ScrollableScreens({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ overflow: false, previous: false, next: false, width: 100, left: 0 });
  const update = useCallback(() => {
    const viewport = ref.current;
    if (!viewport) return;
    const maximum = viewport.scrollWidth - viewport.clientWidth;
    const next = {
      overflow: maximum > 2,
      previous: viewport.scrollLeft > 2,
      next: viewport.scrollLeft < maximum - 2,
      width: viewport.clientWidth / viewport.scrollWidth * 100,
      left: viewport.scrollLeft / viewport.scrollWidth * 100,
    };
    setScroll((previous) => Object.keys(next).every((key) => previous[key as keyof typeof next] === next[key as keyof typeof next]) ? previous : next);
  }, []);
  useEffect(() => {
    const viewport = ref.current;
    if (!viewport) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    viewport.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [update]);
  const move = (direction: number) => {
    const viewport = ref.current;
    const list = viewport?.firstElementChild;
    if (!viewport || !list) return;
    const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
    const distance = (list.firstElementChild?.getBoundingClientRect().width ?? viewport.clientWidth) + gap;
    viewport.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <>
      <div className={styles.flowHeader}>
        <p id={`${id}-scroll-hint`} className={styles.flowHint}><MoveHorizontal size={18} aria-hidden="true" />Swipe or scroll horizontally to explore.</p>
        {scroll.overflow && <div className={styles.scrollControls} role="group" aria-label="Wireframe navigation">
          <button type="button" onClick={() => move(-1)} disabled={!scroll.previous} aria-label="Scroll to previous screens" aria-controls={`${id}-screens`}><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} disabled={!scroll.next} aria-label="Scroll to next screens" aria-controls={`${id}-screens`}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>}
      </div>
      {scroll.overflow && <div className={styles.scrollIndicator} aria-hidden="true"><span style={{ width: `${scroll.width}%`, left: `${scroll.left}%` }} /></div>}
      <div ref={ref} id={`${id}-screens`} className={styles.horizontalViewport} role="region" aria-label={`${id.replaceAll("-", " ")} screens — scroll horizontally`} aria-describedby={`${id}-scroll-hint`} tabIndex={0}>
        {children}
      </div>
    </>
  );
}

export function ScreenShowcase({ id, image, presentation }: { id: string; image: CaseStudyImage; presentation: ScreenShowcasePresentation }) {
  const { panels, layout = "comparison" } = presentation;
  if (layout === "walkthrough" || layout === "gallery") {
    return (
      <div className={`${styles.showcase} ${styles.walkthrough}`} data-showcase={layout}>
        <ScrollableScreens id={id}>
          <ol className={styles.walkthroughList} aria-label={layout === "walkthrough" ? "Screen flow" : "Screen examples"}>
            {panels.map((panel, i) => (
              <li key={panel.id} className={styles.walkthroughStep}>
                <ShowcasePanel panel={panel} image={image} index={i} />
                {layout === "walkthrough" && i < panels.length - 1 && (
                  <div className={styles.flowTransition}>
                    <svg viewBox="0 0 56 28" aria-hidden="true"><circle cx="4" cy="14" r="3" /><path d="M9 14H49m-5-5 5 5-5 5" /></svg>
                    <span>{panel.transition ?? "Continue"}</span>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </ScrollableScreens>
      </div>
    );
  }
  if (layout === "branch") {
    return (
      <div className={`${styles.showcase} ${styles.branch}`} data-showcase="branch">
        <div className={styles.root}><ShowcasePanel panel={panels[0]} image={image} index={0} /></div>
        <div className={styles.branchLabel}>{presentation.connectorLabel}</div>
        <svg className={styles.branchLines} viewBox="0 0 900 68" preserveAspectRatio="none" aria-hidden="true">
          <defs><marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 8 5 L 1 9" /></marker></defs>
          <circle cx="450" cy="4" r="3" />
          <path d="M450 4 V20 Q450 30 440 30 H160 Q150 30 150 40 V62" markerEnd={`url(#${id}-arrow)`} />
          <path d="M450 4 V62" markerEnd={`url(#${id}-arrow)`} />
          <path d="M450 4 V20 Q450 30 460 30 H740 Q750 30 750 40 V62" markerEnd={`url(#${id}-arrow)`} />
        </svg>
        <div className={`${styles.panelGrid} ${styles.threeColumns}`}>
          {panels.slice(1).map((panel, i) => (
            <div key={panel.id} className={styles.branchTarget}>
              <div className={styles.mobileBranch}><ArrowDown size={16} aria-hidden="true" /><span>From search suggestions</span></div>
              <ShowcasePanel panel={panel} image={image} index={i + 1} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={`${styles.showcase} ${layout === "detail" ? styles.detail : ""}`} data-showcase={layout}>
      <div className={`${styles.panelGrid} ${layout === "sequence" ? styles.sequence : ""} ${panels.length === 3 ? styles.threeColumns : ""}`}>
        {panels.map((panel, i) => (
          <div key={panel.id} className={styles.panelSlot}>
            <ShowcasePanel panel={panel} image={image} index={i} />
            {layout === "sequence" && i < panels.length - 1 && <SequenceConnector label={presentation.connectorLabel} />}
          </div>
        ))}
      </div>
    </div>
  );
}
