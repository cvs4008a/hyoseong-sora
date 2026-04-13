
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script"; // next/script에서 Script 컴포넌트 가져오기
import "./globals.css";

// react-slick 스타일시트 추가
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "최효성 & 이소라 - 우리의 결혼식에 초대합니다",
  description: "2024년 10월 18일, 최효성, 이소라의 결혼식에 소중한 여러분을 초대합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <Script
          src={`//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY}&autoload=false`}
          strategy="beforeInteractive" // 페이지가 상호작용하기 전에 스크립트를 로드합니다.
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
