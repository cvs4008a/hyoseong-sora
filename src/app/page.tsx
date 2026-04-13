
import React from 'react';
import PhotoGallery from '../components/PhotoGallery';
import WeddingDetails from '../components/WeddingDetails';

export default function WeddingInvitation() {
  return (
    <main className="min-h-screen bg-gray-100 font-sans">
      {/* Hero Section */}
      <section 
        className="h-screen flex flex-col justify-center items-center text-center p-4 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523438943993-12a134d19b4b?q=80&w=3540&auto=format&fit=crop')" }}
      >
        <div className="bg-black bg-opacity-40 p-8 md:p-12 rounded-xl shadow-lg">
          <p className="text-lg md:text-xl text-white tracking-widest mb-2">
            WE ARE GETTING MARRIED
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-serif">
            최효성 & 이소라
          </h1>
          <p className="text-base md:text-lg text-gray-200">
            2024년 10월 18일 토요일 오전 11시 20분
            <br />
            KDW 강동 웨딩홀
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="bg-white text-center py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-12">신랑 & 신부</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-16">
            {/* Groom Info */}
            <div className="text-gray-600">
              <p className="text-lg">신랑측 혼주</p>
              <p className="text-2xl font-semibold text-gray-900 mt-2">최효성</p>
            </div>

            {/* Bride Info */}
            <div className="text-gray-600">
              <p className="text-lg">신부측 혼주</p>
              <p className="text-2xl font-semibold text-gray-900 mt-2">이소라</p>
            </div>
          </div>
          <div className="mt-12">
            <button className="bg-gray-800 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-700 transition duration-300">
              마음 전하실 곳
            </button>
          </div>
        </div>
      </section>

      {/* Invitation Section */}
      <section className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-8">초대합니다</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            오랜 기다림 속에서 저희 두 사람, 서로에게 가장 귀한 선물이 되었습니다.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            늘 곁에서 아낌없는 응원과 사랑을 보내주신 여러분을 모시고,
            <br />
            이제는 하나가 되어 새로운 시작을 하려 합니다.
          </p>
          <p className="text-gray-600 leading-relaxed">
            귀한 걸음 하시어 저희의 첫걸음을 축복해주시면 더없는 기쁨으로 간직하겠습니다.
          </p>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <PhotoGallery />

      {/* Wedding Details Section */}
      <WeddingDetails />

      {/* 여기에 다른 섹션들이 추가될 예정입니다. */}
    </main>
  );
}
