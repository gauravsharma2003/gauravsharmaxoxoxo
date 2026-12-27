import { useEffect, useRef, useState } from "react";
import useSeen from "../useSeen";

// A pentatonic scale, so any order of notes sounds good.
const notes = [["C", 261.63], ["D", 293.66], ["E", 329.63], ["G", 392], ["A", 440], ["high C", 523.25], ["high D", 587.33], ["high E", 659.25]];

export default function MusicBars() {
  const bars = useRef(null);
  const audio = useRef(null);
  const tune = useRef([]);
  const last = useRef(-1);
  const start = useRef({});
  const timers = useRef([]);
  const [canReplay, setCanReplay] = useState(false);

  const bounce = (index, depth = 0.9) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    bars.current?.children[index].animate([{ transform: `scaleY(${depth})` }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.34,1.9,.5,1)" });
  };
  const stop = () => timers.current.forEach(clearTimeout);

  useSeen(bars, () => notes.forEach((_, index) => setTimeout(bounce, index * 70, index, 0.82)));
  useEffect(() => () => {
    stop();
    audio.current?.close();
  }, []);

  const sound = (index) => {
    audio.current ??= new AudioContext();
    const context = audio.current;
    context.resume();
    const now = context.currentTime;
    for (const [multiple, volume, length] of [[1, 0.3, 1.2], [4, 0.07, 0.22]]) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = notes[index][1] * multiple;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + length);
    }
    bounce(index);
  };

  const play = (index) => {
    stop();
    const now = performance.now();
    const previous = tune.current[tune.current.length - 1];
    // A pause of three seconds starts a new tune.
    if (previous && now - previous.time > 3000) tune.current = [];
    tune.current.push({ index, time: now });
    sound(index);
    if (tune.current.length > 2) setCanReplay(true);
  };

  const replay = () => {
    stop();
    const first = tune.current[0].time;
    timers.current = tune.current.map(({ index, time }) => setTimeout(sound, time - first, index));
  };

  const indexOf = (element) => Array.prototype.indexOf.call(bars.current.children, element);

  return (
    <>
      <div
        className="bars"
        ref={bars}
        role="group"
        aria-label="Eight bars that play notes"
        onPointerDown={(event) => {
          // A finger can be the start of a scroll, so it plays when it slides sideways or lifts.
          const touch = event.pointerType === "touch";
          start.current = { x: event.clientX, y: event.clientY };
          last.current = touch ? -1 : indexOf(event.target);
          if (last.current >= 0) play(last.current);
        }}
        onPointerUp={(event) => {
          const index = indexOf(event.target);
          if (event.pointerType === "touch" && last.current < 0 && index >= 0) play(index);
        }}
        onPointerMove={(event) => {
          if (!event.buttons) return;
          const { x, y } = start.current;
          if (last.current < 0 && Math.abs(event.clientX - x) <= Math.abs(event.clientY - y)) return;
          const index = indexOf(document.elementFromPoint(event.clientX, event.clientY));
          if (index >= 0 && index !== last.current) {
            last.current = index;
            play(index);
          }
        }}
        onClick={(event) => {
          // A finger unlocks sound only when it lifts. Keyboard clicks have detail 0.
          audio.current?.resume();
          const index = indexOf(event.target);
          if (index >= 0 && !event.detail) play(index);
        }}
      >
        {notes.map(([name], index) => (
          <button key={name} type="button" style={{ "--i": index }} aria-label={`Play ${name}`} />
        ))}
      </div>
      <div className="under">
        {canReplay ? (
          <button type="button" onClick={replay}>Lovely. Play it back</button>
        ) : (
          <p className="note">Tap a bar, or slide across. It makes sound.</p>
        )}
      </div>
    </>
  );
}
