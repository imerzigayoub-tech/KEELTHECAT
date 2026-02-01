import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Home from './pages/Home';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#fafafa] text-gray-900 selection:bg-pink-200 selection:text-pink-900">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>

        <footer className="fixed bottom-2 right-4 text-[10px] text-gray-500 uppercase tracking-widest z-40 pointer-events-none opacity-50 mix-blend-difference">
          © {new Date().getFullYear()} AIOOOKI
        </footer>
      </div>
    </Router>
  );
};

export default App;