import { useEffect } from "react";
import assetUrl from "../asset-url";

// A deep, soft tap made for this site, like the small vibration of a phone.
// The file holds 4 presses and then 4 releases, each a little different. Each one has 0.3 seconds.
const TAKES = 4;
const LENGTH = 0.3;

// Every link and button has a press and a release.
export default function useClickSounds() {
  useEffect(() => {
    let takes;
    let loading;
    let context;
    let idle;
    let pressed;

    const load = () => {
      if (loading) return;
      loading = fetch(assetUrl("/assets/sounds/click.flac"))
        .then((response) => response.arrayBuffer())
        .then((data) => new OfflineAudioContext(1, 1, 48000).decodeAudioData(data))
        .then((buffer) => (takes = buffer))
        .catch(() => {});
    };
    const play = (control, release, delay = 0) => {
      load();
      if (!takes) return;
      context ??= new AudioContext();
      context.resume();
      const source = context.createBufferSource();
      const volume = context.createGain();
      source.buffer = takes;
      source.playbackRate.value = Number(control.dataset.pitch) || 1;
      volume.gain.value = 0.5;
      source.connect(volume).connect(context.destination);
      source.start(context.currentTime + delay, LENGTH * (Math.floor(Math.random() * TAKES) + (release ? TAKES : 0)), LENGTH);
      clearTimeout(idle);
      idle = setTimeout(() => context.suspend(), 10000);
    };
    // The music bars play their own notes.
    const find = (event) => !event.target.closest(".bars, .bars + .under") && event.target.closest("a, button");

    const down = (event) => {
      pressed = event.pointerType === "mouse" && event.button === 0 && find(event);
      if (pressed) play(pressed, false);
    };
    const click = (event) => {
      const control = find(event);
      if (!control) return;
      // A finger can start a scroll, so touch and keyboard get both halves here.
      if (pressed !== control) play(control, false);
      play(control, true, pressed === control ? 0 : 0.07);
      pressed = null;
    };

    // The file loads when the reader first does something, so it does not slow the page.
    const signs = ["pointermove", "pointerdown", "keydown", "scroll"];
    signs.forEach((sign) => window.addEventListener(sign, load, { once: true, passive: true }));
    document.addEventListener("pointerdown", down);
    document.addEventListener("click", click);
    return () => {
      signs.forEach((sign) => window.removeEventListener(sign, load));
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("click", click);
      clearTimeout(idle);
      context?.close();
    };
  }, []);
}
