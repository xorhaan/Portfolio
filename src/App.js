import { useLayoutEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ProjectsPage from './pages/ProjectsPage';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import StageNavigation from './pages/StageNavigation';
import Contours from './pages/Contours';

function Portfolio() {
  const { pathname, hash, key } = useLocation();
  const staged = pathname === '/' || pathname === '/about';

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return (
    <>
      <Contours />
      <Navbar />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/leetcode" element={<Navigate to="/about#leetcode" replace />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </main>
      <Footer />
      {staged && <StageNavigation key={pathname} />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Portfolio />
      <Analytics />
    </BrowserRouter>
  );
}
