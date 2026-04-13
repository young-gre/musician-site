"use client";

import { useReveal } from "@/hooks/useReveal";

const MusicIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
  </svg>
);

const lessons = [
  {
    title: "입문 레슨",
    level: "Beginner",
    desc: "피아노를 처음 시작하는 분을 위한 기초 과정. 올바른 자세, 악보 읽기, 기본 테크닉을 다룹니다.",
    duration: "50분",
    format: "대면 / 온라인",
    price: "₩80,000",
    featured: false,
  },
  {
    title: "심화 레슨",
    level: "Intermediate · Advanced",
    desc: "클래식과 재즈 레퍼토리를 깊이 있게 탐구합니다. 해석, 즉흥 연주, 무대 준비까지 맞춤 커리큘럼을 제공합니다.",
    duration: "60분",
    format: "대면 / 온라인",
    price: "₩120,000",
    featured: true,
  },
  {
    title: "마스터클래스",
    level: "Professional",
    desc: "전공생·연주자를 위한 심층 마스터클래스. 콩쿠르 준비, 연주 해석, 커리어 멘토링을 포함합니다.",
    duration: "90분",
    format: "대면 전용",
    price: "₩200,000",
    featured: false,
  },
];

export default function Lessons() {
  const ref = useReveal();

  return (
    <section id="lessons" className="section sectionAlt" ref={ref}>
      <div className="sectionHeader reveal">
        <div className="sectionLabel">Learn</div>
        <h2 className="sectionTitle">Private Lessons</h2>
      </div>
      <div className="lessonsContainer">
        {lessons.map((l, i) => (
          <div
            key={i}
            className={`lessonCard reveal ${l.featured ? "lessonFeatured" : ""}`}
          >
            <div className="lessonIcon">
              <MusicIcon />
            </div>
            <h4>{l.title}</h4>
            <div className="lessonLevel">{l.level}</div>
            <p>{l.desc}</p>
            <div className="lessonDetails">
              <div className="lessonDetail">
                <span className="lessonDetailLabel">시간</span>
                <span className="lessonDetailValue">{l.duration}</span>
              </div>
              <div className="lessonDetail">
                <span className="lessonDetailLabel">형태</span>
                <span className="lessonDetailValue">{l.format}</span>
              </div>
            </div>
            <div className="lessonPrice">{l.price}</div>
            <div className="lessonPriceUnit">1회 기준</div>
            <a href="#" className="lessonBtn">
              문의하기
            </a>
          </div>
        ))}
      </div>
      <p className="lessonsNote reveal">
        모든 레슨은 사전 예약제로 운영됩니다. 4회·8회 패키지 등록 시 할인이
        적용됩니다.
        <br />
        문의 및 예약은 이메일 또는 아래 SNS를 통해 연락해 주세요.
      </p>
    </section>
  );
}
