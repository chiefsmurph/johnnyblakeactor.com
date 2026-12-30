"use client";

import { useEffect } from "react";

/**
 * Umami events for the actor site (John 12/30/2026). Nothing visible, no cookies, nothing personal.
 *   link-click      {url, label}        every link; same keys as chiefsmurph.com, so the Sunday sites email lists them
 *   resume-download {file}              also sent for the PDF button
 *   video-play      {video}             first play of each video per page view
 *   video-progress  {video, pct:50}     halfway through (skipping ahead counts)
 *   video-complete  {video}             reached 95% (people often leave during the credits)
 * The bot gate and the ?nostats opt-out live in the tracker script itself, so both apply here too.
 *
 * YouTube and Vimeo players live in iframes, so clicks inside them can't be seen; both players report their state
 * by postMessage once asked. No extra script is loaded. YouTube needs enablejsapi=1 (set in YouTubeEmbed).
 */
type Data = Record<string, string | number>;

function track(name: string, data: Data) {
  try {
    const u = (window as unknown as { umami?: { track?: (n: string, d?: Data) => unknown } }).umami;
    if (typeof u?.track !== "function") return;
    void Promise.resolve(u.track(name, data)).catch(() => undefined);
  } catch {
    // analytics must never break the page
  }
}

const YT = "https://www.youtube.com";
const VIMEO = "https://player.vimeo.com";

export function ClickTracking() {
  useEffect(() => {
    // ---- links ----
    const onClick = (ev: MouseEvent) => {
      if (ev.type === "auxclick" && ev.button !== 1) return; // middle click opens a tab; right click doesn't count
      const a = (ev.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (/\.pdf($|[?#])/i.test(href)) {
        track("resume-download", { file: href.split("/").pop() ?? href });
        track("link-click", { url: href, label: "Resume (PDF)" });
        return;
      }
      // Cloudflare rewrites mailto: links to /cdn-cgi/l/email-protection until its decoder runs
      if (/^mailto:/i.test(href) || href.includes("/email-protection")) return track("link-click", { url: "mailto", label: "Email" });
      const label = (a.dataset.track || a.textContent || href).replace(/\s+/g, " ").trim().slice(0, 60);
      track("link-click", { url: a.href.slice(0, 200), label });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);

    // ---- videos ----
    const sent = new Set<string>();
    const once = (name: string, video: string, extra?: Data) => {
      const key = `${name}|${video}`;
      if (sent.has(key)) return;
      sent.add(key);
      track(name, { video, ...extra });
    };
    const frames = () => Array.from(document.querySelectorAll<HTMLIFrameElement>("iframe"));
    // YouTube's player can change the iframe title, so the name comes from data-video
    const nameOf = (f: HTMLIFrameElement) => f.dataset.video || f.title;
    const originOf = (f: HTMLIFrameElement) => (f.src.startsWith(YT) ? YT : f.src.startsWith(VIMEO) ? VIMEO : null);
    const answered = new WeakSet<HTMLIFrameElement>();
    const duration = new WeakMap<HTMLIFrameElement, number>();

    const hello = (f: HTMLIFrameElement) => {
      const origin = originOf(f);
      if (!origin || !f.contentWindow) return;
      const say = (o: unknown) => f.contentWindow?.postMessage(JSON.stringify(o), origin);
      if (origin === YT) say({ event: "listening", id: nameOf(f), channel: "widget" });
      else for (const value of ["play", "timeupdate", "ended"]) say({ method: "addEventListener", value });
    };

    const progress = (f: HTMLIFrameElement, seconds: number, total: number) => {
      if (total > 0 && seconds / total >= 0.5) once("video-progress", nameOf(f), { pct: 50 });
      if (total > 0 && seconds / total >= 0.95) once("video-complete", nameOf(f));
    };

    const onMessage = (ev: MessageEvent) => {
      if (ev.origin !== YT && ev.origin !== VIMEO) return;
      const f = frames().find((x) => x.contentWindow === ev.source);
      if (!f) return;
      let m: any = ev.data;
      if (typeof m === "string") {
        try { m = JSON.parse(m); } catch { return; }
      }
      if (!m || typeof m !== "object") return;
      if (ev.origin === YT) {
        answered.add(f);
        const info = m.info && typeof m.info === "object" ? m.info : {};
        const state = m.event === "onStateChange" ? m.info : info.playerState;
        if (typeof info.duration === "number" && info.duration > 0) duration.set(f, info.duration);
        if (state === 1) once("video-play", nameOf(f));
        if (typeof info.currentTime === "number") progress(f, info.currentTime, duration.get(f) ?? 0);
        if (state === 0) once("video-complete", nameOf(f));
      } else {
        if (m.event === "ready") return hello(f);
        answered.add(f);
        if (m.event === "play") once("video-play", nameOf(f));
        // asked for as "timeupdate", but the player sends it as "playProgress" (seen live 12/30)
        if ((m.event === "playProgress" || m.event === "timeupdate") && m.data) progress(f, Number(m.data.seconds), Number(m.data.duration));
        if (m.event === "ended" || m.event === "finish") once("video-complete", nameOf(f));
      }
    };
    window.addEventListener("message", onMessage);

    // The videos load lazily, so keep asking each player until it answers.
    const timer = window.setInterval(() => {
      const waiting = frames().filter((f) => originOf(f) && !answered.has(f));
      waiting.forEach(hello);
      if (!waiting.length) window.clearInterval(timer);
    }, 1000);

    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
      window.removeEventListener("message", onMessage);
      window.clearInterval(timer);
    };
  }, []);
  return null;
}
