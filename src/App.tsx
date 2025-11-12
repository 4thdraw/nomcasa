// src/App.tsx
import Header from './layout/Header'; // Header 컴포넌트 불러오기

function App() {
  return (
    <>
      <Header />
      {/* 여기에 다른 섹션이나 콘텐츠가 들어갑니다 */}
      <main>
        {/* 💡 useScrollSpy 훅이 작동하도록, href와 일치하는 id를 가진 섹션들을 배치해야 합니다. */}
        <section id="minimal" className="section-padding h-[100vh] bg-gray-100 pt-[200px]">
          <div className="container_1450">미니멀 섹션</div>
        </section>
        <section id="upcycling" className="section-padding h-[100vh] bg-gray-200">
          <div className="container_1450">친환경 섹션</div>
        </section>
        <section id="premium" className="section-padding h-[100vh] bg-gray-300">
          <div className="container_1450">프리미엄 섹션</div>
        </section>
        {/* ... 나머지 섹션들 ... */}
        <section id="lineup" className="section-padding h-[50vh] bg-gray-400">
          <div className="container_1450">MONCASA 섹션</div>
        </section>
      </main>
    </>
  );
}

export default App;