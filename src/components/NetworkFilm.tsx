"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function NetworkFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    const video = film.current!;
    const stage = video.parentElement!;
    const hero = stage.parentElement!;
    const fallback = matchMedia("(prefers-reduced-motion: reduce), (max-width: 820px)");
    let visible = false;
    function update() {
      if (fallback.matches || paused.current || !visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = "/network.mp4";
      video.play().catch(() => setPlaying(false));
    }
    function reveal() {
      const distance = Math.max(0, 76 - hero.getBoundingClientRect().top);
      stage.style.setProperty("--reveal", String(Math.min(distance / 320, 1)));
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(hero);
    fallback.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("scroll", reveal, { passive: true });
    reveal();
    return () => {
      observer.disconnect();
      fallback.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("scroll", reveal);
      video.pause();
    };
  }, []);

  return <>
    <div className="network" aria-hidden="true">
      <video muted loop playsInline preload="none" ref={film} poster="/network.jpg"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}/>
    </div>
    {!failed && <button className="motion-control" aria-label={playing ? "Pause background video" : "Play background video"}
      onClick={() => {
        const video = film.current!;
        paused.current = !video.paused;
        if (paused.current) video.pause();
        else video.play().catch(() => setFailed(true));
      }}>
      {playing ? <Pause size={16}/> : <Play size={16}/>}
    </button>}
  </>;
}
