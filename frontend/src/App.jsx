import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import About from './components/About/About';
import Products from './components/Products/Products';
import Reviews from './components/Reviews/Reviews';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import OrderPage from './pages/OrderPage/OrderPage';
import SectionVideoBackground from './components/Background/SectionVideoBackground';

function HomePage() {
  return (
    <main className="page-shell page-shell--home">
      <Home />
      <About />
      <Products />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.hash.replace('#', '');

    if (location.pathname === '/' && sectionId) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);

      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    return undefined;
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <SectionVideoBackground />
      {/* Home backdrop moved into the Home component so it's scoped to the section */}
      <ScrollManager />
      <Navbar />
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </div>
  );
}
