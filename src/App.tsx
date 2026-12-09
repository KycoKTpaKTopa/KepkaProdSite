import { useEffect, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import PortfolioDetails from './components/PortfolioDetails';

const sectionIdByPath: Record<string, string> = {
  '/about': 'about',
  '/projects': 'projects',
  '/contacts': 'contacts',
};

type SiteShellProps = {
  children: ReactNode;
};

function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const sectionId = sectionIdByPath[location.pathname];
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
  }, [location.pathname]);

  return (
    <SiteShell>
      <main>
        <Hero />
        <About />
        <Projects />
        <Contacts />
      </main>
    </SiteShell>
  );
}

function DetailsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <SiteShell>
      <main>
        <PortfolioDetails />
      </main>
    </SiteShell>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<HomePage />} />
      <Route path="/projects" element={<HomePage />} />
      <Route path="/contacts" element={<HomePage />} />
      <Route path="/details" element={<DetailsPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default App;
