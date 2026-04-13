"use client";

import { useState, useEffect, useRef } from "react";
import { useReveal } from "@/hooks/useReveal";

const tracks = [
  { num: "01", title: "Nocturne in Blue", sub: "Original Composition", album: "Reflections", duration: "5:42" },
  { num: "02", title: "Waltz for Autumn", sub: "Jazz Arrangement", album: "Reflections", duration: "4:18" },
  { num: "03", title: "Goldberg Reimagined", sub: "Bach · Jazz Fusion", album: "Crossings", duration: "7:05" },
  { num: "04", title: "한강의 저녁", sub: "Original · Solo Piano", album: "Crossings", duration: "6:21" },
  { num: "05", title: "Clair de Lune — Live", sub: "Debussy · Live Recording", album: "Live in Seoul", duration: "5:58" },
];

export default function MusicPlayer() {
  const sectionRef = useReveal();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectTrack = (i: number) => {
    setActiveIdx(i);
    setPlaying(true);
    setProgress(0);
  };

  const togglePlay = () => setPlaying((p) => !p);

  const nextTrack = () => {
    if (activeIdx === null) return;
    selectTrack((activeIdx + 1) % tracks.length);
  };
  const prevTrack = () => {
    if (activeIdx === null) return;
    selectTrack((activeIdx - 1 + tracks.length) % tracks.length);
  };

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (playing && activeIdx !== null) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => (p >= 100 ? 0 : p + 0.15));
      }, 100);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing, activeIdx]);

  return (
    <section id="music" className="section sectionAlt" ref={sectionRef}>
      <div className="sectionHeader reveal">
        <div className="sectionLabel">Listen</div>
        <h2 className="sectionTitle">Selected Works</h2>
      </div>
      <div className="playerContainer">
        <div className="trackList">
          {tracks.map((t, i) => (
            <div
              key={i}
              className={`track reveal ${activeIdx === i ? "trackActive" : ""}`}
              onClick={() => selectTrack(i)}
            >
              <div className="trackNum">
                <span className="trackNumText">{t.num}</span>
                <svg className="playIcon" viewBox="0 0 18 18">
                  <polygon points="4,2 16,9 4,16" />
                </svg>
              </div>
              <div>
                <div className="trackInfoTitle">{t.title}</div>
                <span className="trackInfoSub">{t.sub}</span>
              </div>
              <span className="trackAlbum">{t.album}</span>
              <span className="trackDuration">{t.duration}</span>
            </div>
          ))}
        </div>

        {activeIdx !== null && (
          <div className="nowPlaying">
            <div className="npInfo">
              <div className="npInfoTitle">{tracks[activeIdx].title}</div>
              <span className="npInfoSub">{tracks[activeIdx].sub}</span>
            </div>
            <div className="npControls">
              <button className="npBtn" onClick={prevTrack}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13 2l-7 6 7 6V2zM4 2h2v12H4V2z" />
                </svg>
              </button>
              <button className="npBtnMain" onClick={togglePlay}>
                {playing ? (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                    <rect x="4" y="2" width="4" height="14" />
                    <rect x="10" y="2" width="4" height="14" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                    <polygon points="5,2 16,9 5,16" />
                  </svg>
                )}
              </button>
              <button className="npBtn" onClick={nextTrack}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M3 2l7 6-7 6V2zM10 2h2v12h-2V2z" />
                </svg>
              </button>
            </div>
            <div className="npProgress">
              <span className="npTime">1:24</span>
              <div className="progressBar">
                <div className="progressFill" style={{ width: `${progress}%` }} />
              </div>
              <span className="npTime">{tracks[activeIdx].duration}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
