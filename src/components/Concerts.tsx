"use client";

import { useReveal } from "@/hooks/useReveal";

const concerts = [
  { day: "28", month: "May", title: "Solo Recital — Reflections", venue: "예술의전당 콘서트홀, 서울", soldOut: false },
  { day: "14", month: "Jun", title: "Jazz Trio Night", venue: "Blue Note Tokyo, 도쿄", soldOut: false },
  { day: "03", month: "Jul", title: "Crossings — Album Release Concert", venue: "롯데콘서트홀, 서울", soldOut: true },
  { day: "22", month: "Aug", title: "Summer Jazz Festival", venue: "Montreux Jazz Festival, 스위스", soldOut: false },
];

export default function Concerts() {
  const ref = useReveal();

  return (
    <section id="concerts" className="section" ref={ref}>
      <div className="sectionHeader reveal">
        <div className="sectionLabel">Live</div>
        <h2 className="sectionTitle">Upcoming Concerts</h2>
      </div>
      <div className="concertsList">
        {concerts.map((c, i) => (
          <div key={i} className="concertItem reveal">
            <div className="concertDate">
              <div className="concertDay">{c.day}</div>
              <div className="concertMonth">{c.month}</div>
            </div>
            <div>
              <div className="concertInfoTitle">{c.title}</div>
              <p className="concertVenue">{c.venue}</p>
            </div>
            <a href="#" className={`ticketBtn ${c.soldOut ? "soldOut" : ""}`}>
              {c.soldOut ? "Sold Out" : "Tickets"}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
