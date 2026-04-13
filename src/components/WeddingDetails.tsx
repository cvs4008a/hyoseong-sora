"use client";

import React, { useState, useEffect } from 'react';
import { Map, MapMarker } from 'react-kakao-maps-sdk';

const WeddingDetails = () => {
  const calculateDday = () => {
    const weddingDate = new Date('2024-10-18T11:20:00');
    const now = new Date();
    const difference = weddingDate.getTime() - now.getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds };
  };

  const [dDay, setDday] = useState(calculateDday());

  useEffect(() => {
    const timer = setInterval(() => {
      setDday(calculateDday());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 예식장 위치 좌표
  const weddingHallLocation = {
    lat: 37.5283, // 위도
    lng: 127.1247, // 경도
  };

  return (
    <section className="bg-gray-50 py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-12">결혼식 정보</h2>
        
        <div className="bg-white p-8 rounded-lg shadow-lg mb-12">
            <div className="text-2xl font-semibold text-gray-800 mb-2">
                2024년 10월 18일 토요일 오전 11시 20분
            </div>
            <div className="text-lg text-gray-600 mb-6">
                KDW 강동 웨딩홀
            </div>
            <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                    <div className="text-4xl font-bold text-gray-800">{dDay.days}</div>
                    <div className="text-sm text-gray-500">Days</div>
                </div>
                <div>
                    <div className="text-4xl font-bold text-gray-800">{dDay.hours}</div>
                    <div className="text-sm text-gray-500">Hours</div>
                </div>
                <div>
                    <div className="text-4xl font-bold text-gray-800">{dDay.minutes}</div>
                    <div className="text-sm text-gray-500">Minutes</div>
                </div>
                <div>
                    <div className="text-4xl font-bold text-gray-800">{dDay.seconds}</div>
                    <div className="text-sm text-gray-500">Seconds</div>
                </div>
            </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-serif text-gray-800 mb-6">오시는 길</h3>
            <div className="h-80 w-full rounded-lg overflow-hidden">
              <Map 
                center={weddingHallLocation}
                style={{ width: "100%", height: "100%" }}
                level={4} // 지도 확대 레벨
              >
                <MapMarker position={weddingHallLocation} />
              </Map>
            </div>
            <div className="mt-6">
                <a 
                    href="https://map.kakao.com/link/to/KDW 강동 웨딩홀,37.5283,127.1247" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-yellow-400 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition duration-300"
                >
                    카카오맵에서 길찾기
                </a>
            </div>
        </div>

      </div>
    </section>
  );
};

export default WeddingDetails;
