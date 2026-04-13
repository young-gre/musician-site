import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yuna Park — Pianist",
  description:
    "클래식의 깊이와 재즈의 자유를 하나의 언어로. 피아니스트 박유나 공식 홈페이지.",
  openGraph: {
    title: "Yuna Park — Pianist",
    description:
      "서울과 세계 무대를 넘나드는 피아니스트 박유나.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
