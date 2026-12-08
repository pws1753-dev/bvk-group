"use client";

import Link from "next/link";
import { Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Announcement, AnnouncementMessage } from "@/lib/wordpress/announcement";
import styles from "./AnnouncementBar.module.css";

const TONE = {
  green: "bg-brand-deep text-white",
  dark: "bg-ink text-white",
  light: "bg-surface-raised text-ink border-b border-hairline",
} as const;

const PIXELS_PER_SECOND = { slow: 38, normal: 60, fast: 95 } as const;

const dismissedKey = "bvk-announcement-dismissed-session";

const noSubscription = () => () => {};
const motionQuery = "(prefers-reduced-motion: reduce)";
const readReducedMotion = () => window.matchMedia(motionQuery).matches;
const subscribeToMotion = (notify: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const readDismissed = () => {
  try {
    return window.sessionStorage.getItem(dismissedKey) ?? "";
  } catch {
    return "";
  }
};

function AnnouncementLink({ message, tabIndex }: { message: AnnouncementMessage; tabIndex?: number }) {
  if (!message.url) return null;
  const label = message.label || "Learn more";
  const className = "font-semibold underline underline-offset-2";
  return message.url.startsWith("/") ? (
    <Link href={message.url} tabIndex={tabIndex} className={className}>{label}</Link>
  ) : (
    <a href={message.url} target="_blank" rel="noopener noreferrer" tabIndex={tabIndex} className={className}>
      {label}
    </a>
  );
}

/**
 * Slim strip at the very top of every page, edited under Announcement Bar in
 * WordPress. It sits in the normal flow and scrolls away with the page; the
 * fixed header slides up to the top edge as it does (the --announce-offset
 * variable). Closing it dismisses the current messages for this tab session.
 */
export default function AnnouncementBar({ data }: { data: Announcement }) {
  const [closedId, setClosedId] = useState("");
  const [playback, setPlayback] = useState<"auto" | "playing" | "paused">("auto");
  const reducedMotion = useSyncExternalStore(subscribeToMotion, readReducedMotion, () => false);
  const stationary = reducedMotion && playback !== "playing";
  const paused = playback === "paused" || stationary;
  const dismissedId = useSyncExternalStore(noSubscription, readDismissed, () => "");
  const closed = data.dismissible && (closedId === data.id || dismissedId === data.id);
  const ref = useRef<HTMLDivElement>(null);

  // Keep the fixed header just under the bar, and flush with the top once the
  // bar has scrolled out of view.
  useEffect(() => {
    const root = document.documentElement;
    if (closed) {
      root.style.setProperty("--announce-offset", "0px");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = ref.current?.offsetHeight ?? 0;
      root.style.setProperty("--announce-offset", `${Math.max(0, height - window.scrollY)}px`);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(schedule);
    if (ref.current) observer.observe(ref.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      root.style.setProperty("--announce-offset", "0px");
    };
  }, [closed]);

  if (closed) return null;

  // Each copy of the list must be wider than the screen or the loop shows a
  // gap, so a short list is repeated until it is.
  const chars = data.messages.reduce((sum, m) => sum + m.text.length + m.label.length + 8, 0);
  const repeat = Math.max(1, Math.ceil(300 / Math.max(chars, 1)));
  const loop = Array.from({ length: repeat }, () => data.messages).flat();
  const seconds = Math.max(18, Math.round((chars * repeat * 9 + 600) / PIXELS_PER_SECOND[data.speed]));

  const close = () => {
    setClosedId(data.id);
    try {
      window.sessionStorage.setItem(dismissedKey, data.id);
    } catch {
      /* ignore */
    }
  };

  return (
    <div ref={ref} role="region" aria-label="Announcements" data-playback={playback}
      className={`relative z-[60] ${styles.bar} ${TONE[data.style]}`}>
      <div className={styles.strip} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
      }}>
        <div className={styles.track} data-paused={playback === "paused" || undefined} style={{ "--dur": `${seconds}s` } as React.CSSProperties}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} className={styles.list} aria-hidden={copy || undefined}>
              {loop.map((m, i) => (
                <li key={`${i}-${m.text}`} className={styles.item} aria-hidden={copy || i >= data.messages.length || undefined}>
                  <span>{m.text}</span>
                  <AnnouncementLink message={m} tabIndex={copy || i >= data.messages.length ? -1 : undefined} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={paused ? "Play announcements" : "Pause announcements"}
          onClick={() => setPlayback(paused ? "playing" : "paused")}
        >
          {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
        </button>
        {data.dismissible && (
          <button type="button" onClick={close} aria-label="Close announcement">
            <X size={15} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
