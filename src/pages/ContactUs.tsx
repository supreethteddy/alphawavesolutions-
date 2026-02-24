import React from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import contactHeroImg from "../assets/contact-hero.webp";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        backgroundImage={contactHeroImg}
        mainHeadline=""
        highlightedWord="Get"
        headlineAfterHighlight="in Touch"
        subHeadline=""
        showSecondaryButton={false}
        showCtaText={false}
        stat1Value=""
        stat1Label=""
        stat2Value=""
        stat2Label=""
        stat3Value=""
        stat3Label=""
        bottomSectionText="Let's Start a Conversation"
        bottomHighlightedWord="Conversation"
      />

      {/* Contact Form Section */}
      <ContactSection />

      <Footer />
    </div>
  );
};

export default ContactUs;
