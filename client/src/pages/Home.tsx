import LoadingScreen from '@/components/LoadingScreen';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import EmbedsSection from '@/components/EmbedsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LoadingScreen />
      <Header />
      <HeroSection />
      <ProjectsSection />
      <EmbedsSection />
      <Footer />
    </div>
  );
}
