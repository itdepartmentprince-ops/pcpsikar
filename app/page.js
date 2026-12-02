import ScrollProgressBar from '@/components/global/ScrollProgressBar';
import BackToTopButton from '@/components/global/BackToTopButton';
import ScrollRevealObserver from '@/components/global/ScrollRevealObserver';
import TopUpdatesRibbon from '@/components/layout/TopUpdatesRibbon';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import HomeSliderSection from '@/components/sections/HomeSliderSection';
import StatsBannerSection from '@/components/sections/StatsBannerSection';
import CoursesSection from '@/components/sections/CoursesSection';
import BriefSection from '@/components/sections/BriefSection';
import ThreeYearResultsSection from '@/components/sections/ThreeYearResultsSection';
import ResultsOrbitSection from '@/components/sections/ResultsOrbitSection';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import FacilitiesSection from '@/components/sections/FacilitiesSection';
import PcpOnAirSection from '@/components/sections/PcpOnAirSection';
import CampusesSection from '@/components/sections/CampusesSection';
import JaipurCampusSection from '@/components/sections/JaipurCampusSection';
import InfoHubSection from '@/components/sections/InfoHubSection';
import PsatSection from '@/components/sections/PsatSection';
import VideoReviewsSection from '@/components/sections/VideoReviewsSection';
import ReviewsSection from '@/components/sections/ReviewsSection';
import FaqSection from '@/components/sections/FaqSection';

export default function Home() {
  return (
    <div className="relative bg-white text-slate-900 min-h-screen font-sans selection:bg-purple-800 selection:text-white overflow-x-clip">
      <div className="relative z-10 flex flex-col min-h-screen">
        <ScrollProgressBar />
        <TopUpdatesRibbon />
        <Navbar />
        <BackToTopButton />

        <main className="flex-1">
          {/* <HeroSection /> */}
          <HomeSliderSection />
          <StatsBannerSection />
          <CoursesSection />
          <BriefSection />
          <ThreeYearResultsSection />
          <ResultsOrbitSection />
          <WhyChooseSection />
          <FacilitiesSection />
          <PcpOnAirSection />
          <CampusesSection />
          <JaipurCampusSection />
          <InfoHubSection />
          <PsatSection />
          <VideoReviewsSection />
          <ReviewsSection />
          <FaqSection />
        </main>

        <Footer />
        <ScrollRevealObserver />
      </div>
    </div>
  );
}
