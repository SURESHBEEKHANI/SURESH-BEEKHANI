import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import { lazy, Suspense } from 'react';

// Lazy load below-the-fold components
const OriginStory = lazy(() => import('@/components/OriginStory'));
const Services = lazy(() => import('@/components/Services'));
const EngagementModels = lazy(() => import('@/components/EngagementModels'));
const Approach = lazy(() => import('@/components/Approach'));
const Testimonials = lazy(() => import('@/components/Testimonials'));
const Portfolio = lazy(() => import('@/components/PortfolioSection'));
const SolutionsSection = lazy(() => import('@/components/SolutionsSection'));
const VelnixAdvantage = lazy(() => import('@/components/VelnixAdvantage'));
const LatestBlogs = lazy(() => import('@/components/LatestBlogs'));
const FAQ = lazy(() => import('@/components/FAQ'));
const CTAExamples = lazy(() => import('@/components/CTAExamples'));
const Footer = lazy(() => import('@/components/Footer'));

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      <main className="landing-page relative z-10">
        <Hero />

        <Suspense fallback={<div className="h-20 bg-[#050505]" />}>
          <Services />
          <EngagementModels />
          <Approach />
          <Portfolio />
          <Testimonials />
          <SolutionsSection />
          <VelnixAdvantage />
          <OriginStory />
          <LatestBlogs />
          <FAQ />
          <CTAExamples />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-16 bg-[#050505]" />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;