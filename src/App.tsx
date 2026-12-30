import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Internship } from './components/Internship';
import { Certifications } from './components/Certifications';
import { Workshops } from './components/Workshops';
import { Achievements } from './components/Achievements';
import { SoftSkills } from './components/SoftSkills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { downloadResume } from './utils/resume';
import { PROFILE } from './data/portfolio';

interface ToastState {
  type: 'info' | 'success';
  message: string;
}

export function App() {
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleDownloadResume = async () => {
    const result = await downloadResume();
    if (result === 'started') {
      setToast({
        type: 'success',
        message: `Downloading ${PROFILE.resumeFilename}`,
      });
    } else {
      setToast({
        type: 'info',
        message: `Resume file not added yet. Place your PDF at public/${PROFILE.resumeFilename} to enable direct download.`,
      });
    }
    window.setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-obsidian text-softWhite">
      <Navbar />

      <main>
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Internship />
        <Certifications />
        <Workshops />
        <Achievements />
        <SoftSkills />
        <Contact />
      </main>

      <Footer onDownloadResume={handleDownloadResume} />

      {/* Subtle status toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex max-w-md items-start gap-3 rounded-2xl border border-hairline bg-elevated px-4 py-3 text-sm text-softWhite shadow-card"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cementLight" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-cementLight" />
            )}
            <p className="leading-snug text-softWhite/90">{toast.message}</p>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-1 text-mutedGray transition-colors hover:text-softWhite"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
