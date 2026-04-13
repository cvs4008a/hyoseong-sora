"use client";

import React from "react";
import Image from "next/image"; // next/image에서 Image 컴포넌트 가져오기
import Slider from "react-slick";

// 갤러리에 표시될 임시 이미지 데이터
const photos = [
  { id: 1, url: "https://images.unsplash.com/photo-1595232534623-74a8a18c72a8?q=80&w=3540&auto=format&fit=crop" },
  { id: 2, url: "https://images.unsplash.com/photo-1525502619840-81f5e8b4e473?q=80&w=3540&auto=format&fit=crop" },
  { id: 3, url: "https://images.unsplash.com/photo-1546014396-76a4a79b1b6f?q=80&w=3425&auto=format&fit=crop" },
  { id: 4, url: "https://images.unsplash.com/photo-1529624538058-08c8dd906b4b?q=80&w=3538&auto=format&fit=crop" },
  { id: 5, url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=3540&auto=format&fit=crop" },
];

export default function PhotoGallery() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    cssEase: 'linear'
  };

  return (
    <section className="bg-white py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-12">
          우리의 순간들
        </h2>
        <Slider {...settings}>
          {photos.map((photo) => (
            <div key={photo.id}>
              <Image 
                src={photo.url} 
                alt={`Wedding photo ${photo.id}`} 
                width={1920} // 이미지 원본 너비
                height={1080} // 이미지 원본 높이
                className="w-full h-auto object-cover rounded-lg shadow-lg" 
                style={{ maxHeight: '70vh' }} // 기존 스타일 유지
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
