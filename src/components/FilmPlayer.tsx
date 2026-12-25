"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { Film } from "@/lib/films";
import { useReelCaptions } from "./useReelCaptions";

// Some Instagram exports contain a sideways picture or a horizontal film
// inside a vertical frame. Keep the original MP4 and orient only the picture.
export function FilmPlayer({ film }: { film: Film }) {
  const video = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [position, setPosition] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => { setReady(true); }, []);

  const fitted = film.format === "rotated" || film.format === "letterbox";
  const custom = ready && fitted;
  const captions = useReelCaptions(film.src, custom);
  async function toggle() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) return player.pause();
    try {
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  const button = "inline-grid place-items-center size-11 shrink-0 text-white hover:text-amber-200 focus-visible:outline-2";
  return (
    <div ref={box} className="relative grid place-items-center bg-black text-white [&:fullscreen>div:first-child]:max-w-[min(177.78dvh,100vw)]">
      <div className={film.format === "portrait"
        ? "relative aspect-[9/16] w-full max-w-[min(39svh,460px)]"
        : "relative aspect-video w-full max-w-[min(121svh,1152px)] overflow-hidden"}>
        <video
          ref={video}
          src={film.src}
          poster={film.poster}
          aria-label={film.title}
          controls={!custom}
          playsInline
          preload="metadata"
          className={custom && started && film.format === "rotated"
            ? "absolute left-1/2 top-1/2 w-[56.25%] aspect-[9/16] -translate-x-1/2 -translate-y-1/2 -rotate-90"
            : `absolute inset-0 size-full ${custom && started ? "object-cover" : "object-contain"}`}
          onPlaying={() => { setPlaying(true); setStarted(true); }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
          onError={() => setFailed(true)}
        >
          {captions.track}
        </video>
        {captions.overlay}
        {custom && (
          <button type="button" aria-label={playing ? "Pause film" : "Play film"} onClick={toggle}
            className="absolute inset-0 grid place-items-center cursor-pointer focus-visible:outline-2 -outline-offset-4">
            {!playing && <span className="rounded-full border border-white/60 bg-black/60 p-4"><Play size={26} fill="currentColor" /></span>}
          </button>
        )}
      </div>
      {custom && (
        <div className="absolute bottom-0 left-0 right-0 flex items-center gap-1 px-2 bg-gradient-to-t from-black/95 via-black/60 to-transparent pt-3">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={button}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <input className="h-10 flex-1 min-w-0 accent-amber-200" type="range" min={0} max={film.seconds}
            step={0.1} value={Math.min(position, film.seconds)} aria-label="Seek in seconds"
            onChange={(event) => {
              if (video.current) video.current.currentTime = event.target.valueAsNumber;
            }} />
          <span className="mx-2 text-xs tabular-nums">{Math.floor(position / 60)}:{String(Math.floor(position % 60)).padStart(2, "0")} / {film.duration}</span>
          {captions.toggle}
          {film.format !== "letterbox" && (
            <button type="button" aria-label={muted ? "Unmute" : "Mute"} className={button}
              onClick={() => { if (video.current) video.current.muted = !muted; setMuted(!muted); }}>
              {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
            </button>
          )}
          {document.fullscreenEnabled && (
            <button type="button" aria-label="Toggle fullscreen" className={button}
              onClick={() => document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen()}>
              <Maximize size={18} />
            </button>
          )}
        </div>
      )}
      {failed && <p role="alert" className="absolute inset-0 grid place-content-center p-4 text-center bg-black">
        This film could not load. <a href={film.src} className="underline">Open the video file</a>
      </p>}
    </div>
  );
}
