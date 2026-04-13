"use client";

import { useReveal } from "@/hooks/useReveal";

const stats = [
  { num: "200+", label: "Concerts" },
  { num: "4", label: "Albums" },
  { num: "12", label: "Countries" },
];

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section" ref={ref}>
      <div className="aboutGrid">
        <div className="aboutPortrait reveal">Portrait</div>
        <div className="aboutText reveal">
          <h3 className="aboutTitle">
            음악은 <em>대화</em>입니다
          </h3>
          <p>
            서울에서 태어나 클래식 피아노를 시작한 박유나는, 뉴욕 줄리아드에서의
            수학을 거쳐 재즈의 세계에 빠져들었습니다. 바흐의 정교함 위에 재즈의
            즉흥성을 얹는 그만의 음악 언어를 만들어가고 있습니다.
          </p>
          <p>
            &ldquo;악보 위의 음표는 출발점일 뿐, 진짜 음악은 그 사이의 침묵에서
            태어납니다.&rdquo;
          </p>
          <div className="aboutStats">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="statNum">{s.num}</div>
                <div className="statLabel">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
