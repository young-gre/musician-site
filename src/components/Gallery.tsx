"use client";

import { useReveal } from "@/hooks/useReveal";

const photos = [
  { label: "Concert Hall, Seoul 2025", caption: "Solo Recital · 예술의전당", large: true },
  { label: "Recording Session", caption: "Studio · Album Recording" },
  { label: "Blue Note Tokyo", caption: "Jazz Night · Tokyo" },
  { label: "Backstage", caption: "Behind the Scenes" },
  { label: "Festival Stage", caption: "Montreux Jazz Festival" },
];

export default function Gallery() {
  const ref = useReveal();

  return (
    <section id="gallery" className="section sectionAlt" ref={ref}>
      <div className="sectionHeader reveal">
        <div className="sectionLabel">Moments</div>
        <h2 className="sectionTitle">Photo Gallery</h2>
      </div>
      <div className="galleryGrid reveal">
        {photos.map((p, i) => (
          <div key={i} className={`galleryItem ${p.large ? "galleryItemLarge" : ""}`}>
            <div className="gImg">{p.label}</div>
            <div className="galleryOverlay">
              <span>{p.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
