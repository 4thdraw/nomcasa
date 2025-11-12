/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // 💡 폰트와 브레이크포인트는 Tailwind의 기본값을 덮어씁니다.
    // 폰트 설정 (Pretendard는 CSS @font-face로 불러와야 함)
    fontFamily: {
      'sans': ['Pretendard', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
    },
    // 사용자 정의 브레이크포인트 (CSS 파일 기반)
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1200px', // 기존 CSS에서 1200px이 기준점으로 많이 사용됨
      'xxl': '1450px', // container_1450
      'xxxl': '1650px', // container_1650
    },

    extend: {
      // 1. 색상 (Color) 설정
      colors: {
        // CSS 파일의 .mainColor-bg, .mainColor-text 기반
        'signature-main': '#713131', 
        'event-bg': '#F6F1EB', // .review_event 배경색
        'soft-gray': '#ADADAD', // 퀵메뉴, 구분선 등
        'default-link': '#000',
      },

      // 2. 폰트 Weight 별칭 (CSS 파일의 .fw-XXX 기반)
      fontWeight: {
        '100': '100',
        '200': '200',
        '300': '300',
        '400': '400',
        '500': '500',
        '600': '600',
        '700': '700',
      },

      // 3. 커스텀 크기 (Padding, Margin 등)
      spacing: {
        // 기존 CSS의 px-100 (padding-left/right 100px)
        '25': '100px', 
      },
      
      // 4. 복잡한 반응형 폰트 크기 (Utility 대신 Component 또는 CSS Variables 유지 권장)
      //    Tailwind에서 clamp()를 직접 유틸리티로 지원하지 않으므로, 
      //    주요 제목 크기를 커스텀 유틸리티로 정의합니다.
      fontSize: {
        // --fs-event-main: 50px (mobile) | clamp(80px, 3vw + 120px, 140px) (md-xl) | 100px (xl+)
        'event-main': ['50px', { lineHeight: '1' }],
        'event-main-xl': ['100px', { lineHeight: '1' }], // >= 1200px
        
        // --fs-event-sub: 25px (mobile) | clamp(30px, 2vw + 30px, 50px) (md-xl) | 50px (xl+)
        'event-sub': ['25px', { lineHeight: '1.3' }],
        'event-sub-xl': ['50px', { lineHeight: '1.3' }], // >= 1200px

        // --fs-title-lg: 18px (mobile) | clamp(18px, 2vw + 18px, 32px) (md-xl) | 50px (xl+)
        'title-lg': ['18px', { lineHeight: '1.5' }],
        'title-lg-xl': ['50px', { lineHeight: '1.5' }], // >= 1200px
      },

      // 5. 커스텀 컨테이너 (Components에서 정의하는 것이 가장 깔끔)
      //    container_1450, container_1650 등을 여기서는 클래스 유틸리티로 정의하지 않고,
      //    아래 plugins 섹션의 addComponents를 통해 정의합니다.
    },
  },
  
  plugins: [
    // 💡 1. 커스텀 클래스/컴포넌트 정의
    plugin(function({ addComponents, theme }) {
      addComponents({
        // 컨테이너 클래스 (.container_1450, .container_1650)
        '.container_1450': {
          maxWidth: '1450px',
          margin: '0 auto',
          // 모바일 좌우 패딩을 위해 padding-left/right를 별도로 사용하세요.
        },
        '.container_1650': {
          maxWidth: '1650px',
          margin: '0 auto',
          width: '100%',
          // 모바일 좌우 패딩을 위해 padding-left/right를 별도로 사용하세요.
        },

        // 섹션 패딩 (.section_p)
        '.section_p': {
          paddingTop: theme('spacing.12'), // 3rem
          paddingBottom: theme('spacing.12'), // 3rem
          '@screen xl': { // 1200px 이상
            paddingTop: '50px',
            paddingBottom: '50px',
          },
          '@screen 2xl': { // 1450px 이상
            paddingTop: '50px',
            paddingBottom: '50px',
          },
          '@screen 3xl': { // 1650px 이상
            paddingTop: '100px',
            paddingBottom: '100px',
          },
        },
      });
    }),

    // 💡 2. 복잡한 유틸리티 (.fw-XXX 등)는 기존 CSS를 @apply로 재정의하거나
    //    유틸리티 클래스를 사용하세요. (ex: font-bold, font-semibold)
  ],
}