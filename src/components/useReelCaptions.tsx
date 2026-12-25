import { useEffect, useRef, useState } from "react";
import { Captions } from "lucide-react";

// The MP4 is rotated with CSS. Native captions would rotate with it, so keep
// the browser's cue timing and render the text in the upright player frame.
export function useReelCaptions(src: string, active = true) {
  const available = src === "/videos/reel-wed-grand.mp4";
  const ref = useRef<HTMLTrackElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const element = ref.current;
    if (!element || !active || !enabled) return;
    const track = element.track;
    function update() {
      const cue = track.activeCues?.[0] as VTTCue | undefined;
      setText(cue?.text ?? "");
    }
    track.addEventListener("cuechange", update);
    track.mode = "hidden";
    update();
    return () => {
      track.removeEventListener("cuechange", update);
      track.mode = "disabled";
    };
  }, [active, enabled, available]);

  return {
    track: available && (
      <track ref={ref} kind="captions" srcLang="en" label="English"
        src="/captions/reel-wed-grand.en.vtt" />
    ),
    overlay: available && enabled && active && text && (
      <div className="pointer-events-none absolute inset-x-2 bottom-[32%] text-center">
        <span className="box-decoration-clone bg-black/90 px-1 text-xs text-white whitespace-pre-line sm:text-base">{text}</span>
      </div>
    ),
    toggle: available && (
      <button type="button" aria-label="English captions" aria-pressed={enabled}
        onClick={() => setEnabled(!enabled)}
        className="inline-grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-white hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-black">
        <Captions size={20} aria-hidden="true" />
      </button>
    ),
  };
}
