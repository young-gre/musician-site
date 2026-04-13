"use client";

export default function Hero() {
  return (
    <section className="hero">
      <div className="heroContent">
        <div className="heroLabel">Jazz Bassist</div>
        <h1 className="heroTitle">
          Where Silence
          <br />
          Meets <em>Sound</em>
        </h1>
        <p className="heroDesc">
          ㅇㅇㅇㅇㅇ 재즈베이시스트 ㅇㅇㅇㅇ.
          <br />
          재즈의 자유를 하나의 언어로.
        </p>
        <a
          className="heroScroll"
          onClick={() =>
            document.querySelector("#music")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span>Scroll</span>
          <div className="scrollLine" />
        </a>
      </div>
    </section>
  );
}
