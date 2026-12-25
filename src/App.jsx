import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader';
import Footer from './components/Footer';
import DriftMark from './components/DriftMark';
import Seo from './components/Seo';
import Motion from './components/Motion';
import { Analytics } from '@vercel/analytics/react';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventPage from './pages/EventPage';
import AboutPage from './pages/AboutPage';
import SchoolsPage from './pages/SchoolsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export default function App() {
  return (
    <Router>
      <Seo />
      <ScrollToTop />
      <SiteHeader />
      <DriftMark />
      <Motion />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:slug" element={<EventPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/schools" element={<SchoolsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* old addresses from the previous site */}
          <Route path="/for-schools" element={<Navigate to="/schools" replace />} />
          <Route path="/projects" element={<Navigate to="/events" replace />} />
          <Route path="/for-students" element={<Navigate to="/events" replace />} />
          <Route path="/faculty-training" element={<Navigate to="/schools" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </Router>
  );
}
