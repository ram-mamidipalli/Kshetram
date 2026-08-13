import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VishnuGrandFinale } from './components/VishnuGrandFinale';
import { ScrollToTop } from './components/ScrollToTop';
import { FallingLotus } from './components/FallingLotus';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <FallingLotus />
      <div className="relative min-h-screen bg-[#FDFBF7] text-[#1A1918] selection:bg-[#710000] selection:text-white font-sans flex flex-col justify-between">
        {/* Side Kolam Border Framing (Visible on Mobile & Desktop) */}
        <div className="fixed top-0 bottom-0 left-0 w-2.5 sm:w-4 kolam-border-left z-40 shadow-sm border-r border-[#710000]/20 pointer-events-none"></div>
        <div className="fixed top-0 bottom-0 right-0 w-2.5 sm:w-4 kolam-border-right z-40 shadow-sm border-l border-[#710000]/20 pointer-events-none"></div>

        <Navbar />
        
        <main className="relative px-2 sm:px-4 flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        
        <div>
          <Footer />
          <VishnuGrandFinale />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
