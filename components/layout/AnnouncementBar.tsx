"use client";

import Link from "next/link";
import { ChevronRight, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Announcement, AnnouncementMessage } from "@/lib/wordpress/announcement";
import styles from "./AnnouncementBar.module.css";

const TONE = {
  green: "bg-brand-deep text-white",
  dark: "bg-ink text-white",
  light: "bg-surface-raised text-ink border-b border-hairline",
} as const;

const PIXELS_PER_SECOND = { slow: 38, normal: 60, fast: 95 } as const;
const MOBILE_INTERVAL = { slow: 9500, normal: 7500, fast: 5500 } as const;

const dismissedKey = "bvk-announcement-dismissed-session";

const noSubscription = () => () => {};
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

function MobileAnnouncements({ messages, speed }: Pick<Announcement, "messages" | "speed">) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewport = useRef<HTMLUListElement>(null);
  const count = messages.length;

  useEffect(() => {
    if (paused || count < 2) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!mobile.matches || reducedMotion.matches || document.hidden) return;
      if (viewport.current?.contains(document.activeElement)) return;
      setActive((index) => (index + 1) % count);
    }, MOBILE_INTERVAL[speed]);
    return () => window.clearInterval(timer);
  }, [count, paused, speed]);

  return (
    <div className={styles.mobile}>
      <ul ref={viewport} className={styles.mobileViewport} aria-live={paused ? "polite" : "off"}>
        {messages.map((message, index) => {
          const current = index === active % count;
          return (
            <li key={`${index}-${message.text}`} className={styles.mobileSlide}
              data-active={current ? "true" : undefined} aria-hidden={!current} inert={!current}>
              <span>{message.text}</span>{" "}
              <AnnouncementLink message={message} />
            </li>
          );
        })}
      </ul>
      {count > 1 && (
        <div className={styles.mobileControls}>
          <button type="button" className={styles.rotationControl} onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play announcements" : "Pause announcements"}>
            {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
          </button>
          <button type="button" aria-label="Next announcement" onClick={() => setActive((index) => (index + 1) % count)}>
            <ChevronRight size={17} aria-hidden />
          </button>
        </div>
      )}
    </div>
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
    <div ref={ref} role="region" aria-label="Announcements" className={`relative z-[60] ${data.dismissible ? styles.dismissible : ""} ${TONE[data.style]}`}>
      <div className={`${styles.strip} py-2 text-[0.8125rem] font-medium`}>
        <div className={styles.track} style={{ "--dur": `${seconds}s` } as React.CSSProperties}>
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
      <MobileAnnouncements key={data.id} messages={data.messages} speed={data.speed} />
      {data.dismissible && (
        <button
          type="button"
          onClick={close}
          aria-label="Close announcement"
          className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-inherit hover:bg-white/15"
        >
          <X aria-hidden className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
