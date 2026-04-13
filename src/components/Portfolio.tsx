"use client";

import { useReveal } from "@/hooks/useReveal";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M1 7h12M8 2l5 5-5 5" />
  </svg>
);

const works = [
  {
    thumb: "Album — Reflections",
    tag: "Album",
    title: "Reflections",
    desc: "쇼팽과 빌 에반스의 경계를 넘나드는 솔로 피아노 앨범. 2025년 발매, 국내외 주요 스트리밍 플랫폼에서 재생 수 120만 돌파.",
  },
  {
    thumb: "Album — Crossings",
    tag: "Album",
    title: "Crossings",
    desc: "재즈 트리오와 함께한 두 번째 정규 앨범. 바흐 골드베르크 변주곡을 재즈로 재해석한 수록곡이 화제를 모았습니다.",
  },
  {
    thumb: "Film Score — 봄의 기억",
    tag: "Film Score",
    title: "봄의 기억 OST",
    desc: "2024년 부산국제영화제 초청작 '봄의 기억' 영화음악 작곡 및 연주. 피아노 솔로와 현악 앙상블 편곡을 담당했습니다.",
  },
  {
    thumb: "Collaboration",
    tag: "Collaboration",
    title: "Seoul Jazz Orchestra",
    desc: "서울 재즈 오케스트라와의 협연 프로젝트. 거슈윈 'Rhapsody in Blue'를 새롭게 편곡하여 전석 매진 공연을 이끌었습니다.",
  },
];

export default function Portfolio() {
  const ref = useReveal();

  return (
    <section id="portfolio" className="section" ref={ref}>
      <div className="sectionHeader reveal">
        <div className="sectionLabel">Works</div>
        <h2 className="sectionTitle">Portfolio</h2>
      </div>
      <div className="portfolioGrid">
        {works.map((w, i) => (
          <div key={i} className="portfolioCard reveal">
            <div className="portfolioThumb">{w.thumb}</div>
            <div className="portfolioBody">
              <div className="portfolioTag">{w.tag}</div>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
              <a href="#" className="portfolioLink">
                자세히 보기 <ArrowIcon />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
