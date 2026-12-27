import { useEffect, useRef, useState } from "react";
import assetUrl from "../../asset-url";

// Icons from Phosphor.
const play = "M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z";
const pause = "M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z";

const speaker = "M160,32.25V223.69a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.57-51A4,4,0,0,1,80,176.16V79.84a4,4,0,0,1,1.55-3.15l65.57-51a8,8,0,0,1,10,.16A8.27,8.27,0,0,1,160,32.25ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Zm126.77,20.84a8,8,0,0,0-.72,11.3,24,24,0,0,1,0,31.72,8,8,0,1,0,12,10.58,40,40,0,0,0,0-52.88A8,8,0,0,0,186.74,100.84Zm40.89-26.17a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66Z";
const silent = "M213.92,210.62a8,8,0,1,1-11.84,10.76L160,175.09v48.6a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.55-51A4,4,0,0,1,80,176.18V87.09L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-27.21-55.46a8,8,0,0,0,11.29-.7,40,40,0,0,0,0-52.88,8,8,0,1,0-12,10.57,24,24,0,0,1,0,31.72A8,8,0,0,0,186.71,155.16Zm40.92-80.49a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66ZM153,119.87a4,4,0,0,0,7-2.7V32.25a8.27,8.27,0,0,0-2.88-6.4,8,8,0,0,0-10-.16L103.83,59.33a4,4,0,0,0-.5,5.85ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Z";

const all = () => document.querySelectorAll(".clip video");

// After the reader pauses a recording, none of them starts by itself until the reader plays one again.
let stopped = false;

// A recording of an app, with sound. It plays when it is in the middle of the screen, and only one plays at a time.
// Browsers block sound before the first tap or key press on the site. Until then, the play button stays.
export default function Clip({ name, label, mix }) {
  const video = useRef(null);
  const line = useRef(null);
  const ready = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const element = video.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let file;
    let inMiddle = false;
    let gone = false;
    const autoplay = () => !still && !stopped && inMiddle && element.src && element.play().catch(() => {});

    // Safari plays a video only from a host that sends it in parts. This host does not, so the page gets the whole file first.
    ready.current = new Promise((resolve) => {
      const near = new IntersectionObserver((entries) => {
        if (!entries.pop().isIntersecting) return;
        near.disconnect();
        const url = assetUrl(`/assets/videos/${name}.mp4`);
        fetch(url)
          .then((response) => response.blob())
          .then((blob) => (file = URL.createObjectURL(blob)))
          .catch(() => url)
          .then((source) => {
            if (gone) return URL.revokeObjectURL(source);
            element.src = source;
            autoplay();
            resolve();
          });
      }, { rootMargin: "800px 0px" });
      near.observe(element);
    });
    const middle = new IntersectionObserver((entries) => {
      inMiddle = entries.pop().isIntersecting;
      autoplay();
    }, { rootMargin: "-50% 0px" });
    const screen = new IntersectionObserver((entries) => entries.pop().isIntersecting || element.pause());
    middle.observe(element);
    screen.observe(element);

    return () => {
      gone = true;
      middle.disconnect();
      screen.disconnect();
      if (file) URL.revokeObjectURL(file);
    };
  }, [name]);

  const toggle = async () => {
    stopped = playing;
    if (playing) return video.current.pause();
    // Safari allows sound only from a video that loads during a tap, so this tap also unlocks the other recording.
    all().forEach((item) => item.paused && !item.currentTime && item.load());
    await ready.current;
    video.current.play().catch(() => {});
  };

  return (
    <figure className="clip">
      <button type="button" className="mute" aria-label={`${muted ? "Unmute" : "Mute"} both recordings`} onClick={() => all().forEach((item) => (item.muted = !muted))}>
        <svg aria-hidden="true" viewBox="0 0 256 256"><path d={muted ? silent : speaker} /></svg>
        {muted ? "Unmute" : "Mute"}
      </button>
      <button type="button" className="screen" data-playing={playing} aria-label={`${playing ? "Pause" : "Play"} the recording: ${label}`} onClick={toggle}>
        <video
          ref={video}
          width="590"
          height="1282"
          poster={assetUrl(`/assets/videos/${name}.webp`)}
          playsInline
          preload="none"
          onPlay={({ target }) => {
            all().forEach((item) => item !== target && item.pause());
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          onVolumeChange={({ target }) => setMuted(target.muted)}
          onTimeUpdate={({ target }) => line.current?.style.setProperty("--at", target.currentTime / target.duration)}
        />
        <svg aria-hidden="true" viewBox="0 0 256 256"><path d={playing ? pause : play} /></svg>
      </button>
      {mix && (
        <div aria-hidden="true">
          <div className="mix" ref={line} style={{ "--from": `${mix.from}%`, "--to": `${mix.to}%` }}><i /></div>
          <div className="ends"><span>{mix.first}</span><span>Both songs</span><span>{mix.second}</span></div>
        </div>
      )}
    </figure>
  );
}
