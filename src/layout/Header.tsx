// src/components/Header.tsx

import React, { useEffect } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy'; // 훅 import

// SVG 아이콘 (언어 선택 버튼)
const GlobalIcon: React.FC = () => (
  <svg width="29" height="28" viewBox="0 0 29 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[29px] h-[28px] stroke-current stroke-[1.86]">
    <path d="M27.52 14C27.52 15.7072 27.1837 17.3976 26.5304 18.9749C25.8771 20.5521 24.9195 21.9852 23.7124 23.1924C22.5052 24.3995 21.0721 25.3571 19.4949 26.0104C17.9176 26.6637 16.2272 27 14.52 27C12.8128 27 11.1224 26.6637 9.54512 26.0104C7.96789 25.3571 6.53479 24.3995 5.32763 23.1924C4.12047 21.9852 3.16289 20.5521 2.50958 18.9749C1.85627 17.3976 1.52002 15.7072 1.52002 14C1.52002 10.5522 2.88966 7.24558 5.32763 4.80761C7.7656 2.36964 11.0722 1 14.52 1C17.9678 1 21.2744 2.36964 23.7124 4.80761C26.1503 7.24558 27.52 10.5522 27.52 14Z" stroke="currentColor" strokeWidth="1.86"/>
    <path d="M19.7252 13.9999C19.7252 15.7068 19.59 17.398 19.3287 18.9748C19.0688 20.5516 18.6853 21.9841 18.2017 23.1918C17.7194 24.3994 17.1462 25.3562 16.5157 26.01C15.8839 26.6626 15.208 26.9993 14.5255 26.9993C13.843 26.9993 13.1671 26.6626 12.5366 26.01C11.9048 25.3562 11.3316 24.3981 10.8493 23.1918C10.3657 21.9841 9.98222 20.5529 9.72093 18.9748C9.45432 17.33 9.32216 15.6662 9.32575 13.9999C9.32575 12.2931 9.45965 10.6019 9.72093 9.0251C9.98222 7.44828 10.3657 6.01575 10.8493 4.80811C11.3316 3.60048 11.9048 2.64373 12.5353 1.98986C13.1671 1.33859 13.843 1.00061 14.5255 1.00061C15.208 1.00061 15.8839 1.33729 16.5144 1.98986C17.1462 2.64373 17.7194 3.60178 18.2017 4.80811C18.6853 6.01575 19.0688 7.44698 19.3287 9.0251C19.5913 10.6019 19.7252 12.2931 19.7252 13.9999Z" stroke="currentColor" strokeWidth="1.86"/>
    <path d="M1.52002 14H27.5187" stroke="currentColor" strokeWidth="1.86" strokeLinecap="round"/>
  </svg>
);


// 원본 HTML의 gnbItems 데이터
const gnbItems = [
  { label: "미니멀", href: "#minimal" },
  { label: "친환경", href: "#upcycling" },
  { label: "프리미엄", href: "#premium" },
  { label: "취향찾기", href: "#taste" },
  { label: "리뷰", href: "#review" },
  { label: "MONCASA", href: "#lineup" }
];

const Header: React.FC = () => {
  const { activeHash, handleSmoothScroll } = useScrollSpy(gnbItems);
  
  // 헤더 고정 및 숨김 로직 (Original JS의 두 번째 스크립트 로직)
  // 이 로직은 React의 상태 관리 및 ref 사용을 통해 더 깔끔하게 구현 가능하나,
  // 원본 로직을 최대한 유지하여 클래스 및 스타일을 토글하는 방식으로 구현합니다.
  useEffect(() => {
    const hd = document.getElementById("hd");
    // const eventBanner = document.querySelector("#event"); // #event 엘리먼트가 아직 DOM에 없다고 가정하고 로직 단순화
    
    if (!hd) return;
    
    // 원본 로직 단순화: 스크롤 시 fixed-top 및 transform 토글
    const hdTopPosition = hd.offsetTop; 
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // 1. fixed 상태 처리 (100px 스크롤 후 고정)
      if (currentScroll >= hdTopPosition) {
        hd.classList.add("fixed-top", "shadow-md");
        hd.style.top = "0";
      } else {
        hd.classList.remove("fixed-top", "shadow-md");
        // hd.style.top = eventBanner.offsetHeight + "px"; // #event 높이 계산 생략
      }

      // 2. 스크롤 방향에 따라 fade-in / fade-out
      if (currentScroll > lastScroll && currentScroll > hdTopPosition + 50) {
        // 스크롤 내림 (숨기기)
        hd.style.transform = "translateY(-100%)";
        hd.style.opacity = "0";
      } else {
        // 스크롤 올림 (나타내기)
        hd.style.transform = "translateY(0)";
        hd.style.opacity = "1";
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const renderNavItems = (isMobile = false) => (
    <ul 
      id={isMobile ? "m_mon_navi" : "mon_navi"} 
      // Tailwind 치환: d-flex -> flex, d-none -> hidden, d-xl-flex -> xl:flex, gap-5 -> space-x-5
      className={`gnb flex text-white ${isMobile ? 'flex-nowrap justify-start lg:justify-center overflow-x-auto py-3 px-3' : 'hidden xl:flex space-x-5 px-5'}`}
    >
      {gnbItems.map((item) => {
        const isActive = activeHash === item.href;
        const isBold = item.label === "MONCASA"; // 마지막 항목만 굵게
        
        return (
          <li key={item.label} className="gnb_li flex-shrink-0">
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleSmoothScroll(item.href);
              }}
              // Tailwind 치환: d-block -> block, text-white, fw-700/400 -> font-bold/normal
              className={`gnb_li_a block text-white whitespace-nowrap 
                        ${isBold ? 'font-bold' : 'font-normal'} 
                        ${isActive ? 'underline' : 'hover:opacity-80'} 
                        ${isMobile ? 'px-4 py-1 border border-white rounded-full text-sm' : ''}
              `}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );


  return (
    <header 
      id="hd" 
      // 원본 CSS에 의해 absolute/fixed 스타일이 적용됨
      className="bg-signature-main absolute left-0 right-0 z-50 transition-all duration-300 ease-in-out" 
      style={{ top: '0px' }} // 초기 위치 (Original JS 로직이 이 값을 변경함)
    >
      {/* 1. PC 및 Mobile Top Bar */}
      <div className="flex justify-between items-center bg-signature-main px-4 sm:px-5 py-3 sm:py-4">
        <h1 className="flex items-center">
          {/* Tailwind 치환: .logo 클래스 대신 직접 유틸리티 사용 */}
          <a href="#"><img src="./img/logo_white.svg" alt="MONCASA Logo" className="w-[115px] sm:w-[200px] xl:w-auto logo"/></a>
        </h1>
        <div className="flex items-center justify-between">
          <nav className="hidden xl:block">
            {/* PC GNB (d-xl-flex) */}
            {renderNavItems(false)}
          </nav>
          
          {/* Global Button (.global_bt) */}
          <button 
            // Tailwind 치환: d-flex -> flex, align-items-center -> items-center, justify-content-between -> justify-between, fw-500 -> font-medium
            className="global_bt flex items-center justify-between text-white font-medium text-lg xl:text-[20px] gap-1 xl:gap-[5px] px-3 xl:px-[20px] py-[5px] xl:py-[10px] border border-white rounded-full transition-colors hover:bg-white hover:text-signature-main"
          >
            <GlobalIcon />
            KOR
          </button>
        </div>
      </div>
      
      {/* 2. Mobile/Tablet Scrollable Menu (overflow-x-scroll) */}
      <div className="block xl:hidden bg-signature-main overflow-x-auto">
        {/* Mobile GNB (d-inline-flex d-sm-flex d-xl-none) */}
        {renderNavItems(true)}
      </div>
    </header>
  );
};

export default Header;