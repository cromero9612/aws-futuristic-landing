import { NavigationProvider, useNavigation } from './contexts/NavigationContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AWSNewsTicker from './components/AWSNewsTicker';
import TrustLogos from './components/TrustLogos';
import StatsCounter from './components/StatsCounter';
import HowItWorks from './components/HowItWorks';
import Roadmaps from './components/Roadmaps';
import AIPathFinder from './components/AIPathFinder';
import ExamPrep from './components/ExamPrep';
import ServicesGrid from './components/ServicesGrid';
import CareerTimeline from './components/CareerTimeline';
import Gamification from './components/Gamification';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ExamSimulatorPage from './pages/ExamSimulatorPage';
import CoursePage from './pages/CoursePage';
import CertificationsPage from './pages/CertificationsPage';
import FlashcardsPage from './pages/FlashcardsPage';
import CheatSheetPage from './pages/CheatSheetPage';

function AppContent() {
  const { currentPage } = useNavigation();

  if (currentPage.type === 'exam') {
    return (
      <div className="relative min-h-screen bg-dark-bg text-slate-200 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-aws-orange/5 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-cyber-blue/5 to-transparent blur-3xl rounded-full" />
        </div>
        <div className="relative z-10">
          <Navbar />
          <div className="pt-20">
            <ExamSimulatorPage certId={currentPage.certId} />
          </div>
        </div>
      </div>
    );
  }

  if (currentPage.type === 'course') {
    return (
      <div className="relative min-h-screen bg-dark-bg text-slate-200 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-aws-orange/5 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-cyber-blue/5 to-transparent blur-3xl rounded-full" />
        </div>
        <div className="relative z-10">
          <Navbar />
          <div className="pt-20">
            <CoursePage certId={currentPage.certId} />
          </div>
        </div>
      </div>
    );
  }

  if (currentPage.type === 'certifications') {
    return (
      <div className="relative min-h-screen bg-dark-bg text-slate-200 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-aws-orange/5 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-cyber-blue/5 to-transparent blur-3xl rounded-full" />
        </div>
        <div className="relative z-10">
          <Navbar />
          <div className="pt-20">
            <CertificationsPage />
          </div>
        </div>
      </div>
    );
  }

  if (currentPage.type === 'flashcards') {
    return (
      <div className="relative min-h-screen bg-dark-bg text-slate-200 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-aws-orange/5 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-cyber-blue/5 to-transparent blur-3xl rounded-full" />
        </div>
        <div className="relative z-10">
          <Navbar />
          <div className="pt-20">
            <FlashcardsPage certId={currentPage.certId} />
          </div>
        </div>
      </div>
    );
  }

  if (currentPage.type === 'cheatsheet') {
    return (
      <div className="relative min-h-screen bg-dark-bg text-slate-200 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-aws-orange/5 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-cyber-blue/5 to-transparent blur-3xl rounded-full" />
        </div>
        <div className="relative z-10">
          <Navbar />
          <div className="pt-20">
            <CheatSheetPage certId={currentPage.certId} />
          </div>
        </div>
      </div>
    );
  }

  // Landing page
  return (
    <div className="relative min-h-screen bg-dark-bg text-slate-200 overflow-x-hidden selection:bg-aws-orange/30 selection:text-white">
      <div className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-aws-orange/5 to-transparent blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vw] bg-radial-gradient from-cyber-blue/5 to-transparent blur-3xl rounded-full" />
      </div>
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <AWSNewsTicker />
          <TrustLogos />
          <StatsCounter />
          <HowItWorks />
          <Roadmaps />
          <AIPathFinder />
          <ExamPrep />
          <ServicesGrid />
          <CareerTimeline />
          <Gamification />
          <Features />
          <Pricing />
          <Testimonials />
          <FAQ />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
