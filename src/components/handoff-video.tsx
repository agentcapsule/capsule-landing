"use client";

import { type ComponentPropsWithoutRef, useRef, useState } from "react";
import styles from "./handoff-video.module.css";

const source = "/video/agent-capsule-intro-zh.mp4";
const progressKey = "capsule-landing-handoff-time";

// The two homepages are separate documents. Only follow the demo when it is in view.
function keepHandoffPosition(link: HTMLAnchorElement) {
  const section = document.getElementById("how-it-works");
  const video = section?.querySelector("video");
  if (!section || !video) return;

  const rect = video.getBoundingClientRect();
  const visible = section.getBoundingClientRect().top < window.innerHeight / 2
    && rect.bottom > 100 && rect.top < window.innerHeight;
  link.hash = visible ? section.id : "";
  try {
    if (visible && !video.ended && video.currentTime > 0) {
      sessionStorage.setItem(progressKey, String(video.currentTime));
    } else {
      sessionStorage.removeItem(progressKey);
    }
  } catch {
    // Language switching still works when storage is disabled.
  }
}

export function LanguageLink(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} onClick={event => keepHandoffPosition(event.currentTarget)} />;
}

function restorePosition(video: HTMLVideoElement) {
  try {
    const time = Number(sessionStorage.getItem(progressKey));
    sessionStorage.removeItem(progressKey);
    if (time > 0 && time < video.duration) video.currentTime = time;
  } catch {
    // Start at the beginning if the previous position is unavailable.
  }
}

export function HandoffVideo({ locale }: { locale: "zh-CN" | "en" }) {
  const en = locale === "en";
  const player = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"cover" | "player" | "error">("cover");
  const fallback = <a href={source}>{en ? "Open the video file" : "打开视频文件"}</a>;

  function play() {
    const video = player.current;
    if (!video) return;
    video.src = source;
    setState("player");
    video.play().then(() => video.focus({ preventScroll: true })).catch(() => {
      // Leave the native controls available if the browser requires another gesture.
      if (video.error) setState("error");
    });
  }

  return (
    <div className={styles.player}>
      {state === "error" ? fallback : (
        <video
          ref={player}
          playsInline
          preload="none"
          poster="/video/intro-frame.png"
          controls={state === "player"}
          aria-label={en ? "From Codex to DSH (Chinese)" : "从 Codex 到 DSH，接着聊"}
          onLoadedMetadata={event => restorePosition(event.currentTarget)}
          onError={() => setState("error")}
        >
          {fallback}
        </video>
      )}
      {state === "cover" && (
        <button
          type="button"
          className={styles.cover}
          onClick={play}
          aria-label={en ? "Play the 47-second Codex to DSH demo in Chinese" : "播放从 Codex 到 DSH 的交接演示，47 秒"}
        >
          <span className={styles.play}>
            <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
              <path fill="currentColor" d="M10 6.7a1.8 1.8 0 0 1 2.7-1.56l15 9.3a1.83 1.83 0 0 1 0 3.12l-15 9.3A1.8 1.8 0 0 1 10 25.3Z" />
            </svg>
          </span>
          <small className={styles.duration}>{en ? "Chinese · 0:47" : "0:47"}</small>
        </button>
      )}
    </div>
  );
}
