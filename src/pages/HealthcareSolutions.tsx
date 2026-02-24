import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/webdevelopment/StatsSection";
import PortfolioSection from "@/components/PortfolioSection";
import BlogSection from "@/components/BlogSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import KeyFeatures from "@/components/webdevelopment/KeyFeatures";
import HowWeBuild from "@/components/webdevelopment/HowWeBuild";
import WhyChooseAlphaawavesolutions from "@/components/healthcare/WhyChooseAlphaawavesolutions";
import WhoWeHelp from "@/components/healthcare/WhoWeHelp";
import DataScienceHealthcare from "@/components/healthcare/DataScienceHealthcare";
import ITSolutionsFlipCards from "@/components/healthcare/ITSolutionsFlipCards";
import line from "../assets/health-line.png";
import heroImg from "../assets/healthcare-hero.webp";

const HealthcareSolutions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection
        backgroundImage={heroImg}
        mainHeadline=""
        highlightedWord="Healthcare"
        headlineAfterHighlight="Solutions"
        subHeadline="From AI-powered patient portals to clinic automation, we build healthcare solutions that fit your workflows and improve patient care."
        primaryButtonText="Request a Free Quote"
        showSecondaryButton={false}
        showCtaText={false}
        stat1Value="65%"
        stat1Label="Increase in Patient Engagement"
        stat2Value="70%"
        stat2Label="Improvement in Operational Efficiency"
        stat3Value="80%"
        stat3Label="Reduction in Appointment no-shows"
        bottomSectionText="Digital Healthcare Built Around Your Alpha"
        bottomHighlightedWord="Healthcare"
      />
      <StatsSection
        missionText="At Alpha Wave Solutions, we turn your alpha into intuitive, patient-centered Healthcare solutions that transform care delivery and streamline operations."
        highlightedWord="Alpha Wave Solutions, Healthcare, solutions"
        stat1Value="65%"
        stat1Label="Increase in Patient Engagement"
        stat2Value="70%"
        stat2Label="Improvement in Operational Efficiency"
        stat3Value="80%"
        stat3Label="Reduction in Appointment no-shows"
        characterImage=""
        lineImg={line}
      />

      <WhyChooseAlphaawavesolutions />

      <div className="border-y">
        <WhoWeHelp />
      </div>

      <ITSolutionsFlipCards />
      <DataScienceHealthcare />
      <div id="how-we-build" className="border-y">
        <HowWeBuild
          title="How We Build Healthcare Solutions"
          description="At Alpha Wave Solutions, every healthcare project follows a clear, collaborative process — turning your alpha into intelligent, patient-centered solutions, step by step."
        />
      </div>

      <div id="portfolio">
        <PortfolioSection isSlider={true} />
      </div>
      <div id="blog">
        <BlogSection />
      </div>
      <div id="testimonials">
        <TestimonialsSection />
      </div>
      <div id="faq">
        <FAQSection serviceType="healthcare" />
      </div>
      <ContactSection />
      <KeyFeatures
        title="Looking to transform your healthcare operations?"
        subtitle=""
        showCards={false}
        showImage={true}
        characterImage="https://res.cloudinary.com/drdjii8fe/image/upload/v1760377285/2._Underline_lftjhb.png"
      />
      <Footer />
    </div>
  );
};

export default HealthcareSolutions;
