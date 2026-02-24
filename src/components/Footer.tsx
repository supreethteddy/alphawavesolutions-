import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: "About Us", to: "/about" },
    { label: "Our Services", to: "/services" },
    { label: "Healthcare", to: "/healthcare-solutions" },
    { label: "Insights", to: "/blogs" },
    { label: "Get in Touch", to: "/contact" },
  ];

  const services = [
    { label: "Web Dev", to: "/web-development" },
    { label: "App Dev", to: "/app-development" },
    { label: "Software Dev", to: "/software-development" },
    { label: "AI Solutions", to: "/ai-solutions" },
    { label: "Data Science", to: "/data-science-solutions" },
    { label: "Game Dev", to: "/game-development" },
    { label: "UI/UX Design", to: "/uiux-design" },
  ];

  const capabilities = [
    "Process & workflow automation",
    "AI and intelligent automation",
    "Cloud deployment and scaling",
    "Live dashboards and analytics",
    "Conversational AI and voice bots",
    "MVP build and launch",
    "Full-cycle product development",
  ];

  return (
    <footer className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-left mb-6 text-lg font-semibold text-white hover:text-accent transition-colors duration-300"
            >
              Alpha Wave Solutions
            </button>
            <p className="text-white mb-6 leading-relaxed text-sm">
              From vision to deployment.
              <br />
              We build scalable, intelligent
              <br />
              digital products that grow with you.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-accent mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white hover:text-accent transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-accent mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="text-white hover:text-accent transition-colors duration-300 text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div>
            <h3 className="text-lg font-semibold text-accent mb-6">
              Capabilities
            </h3>
            <ul className="space-y-3">
              {capabilities.map((capability, index) => (
                <li key={index}>
                  <span className="text-white text-sm">{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              <p className="text-sm text-white">
                © {new Date().getFullYear()} All rights reserved.{" "}
                <Link to="/privacy-policy" className="text-accent hover:underline">
                  Privacy Policy
                </Link>{" "}
                |{" "}
                <Link to="/terms-of-service" className="text-accent hover:underline">
                  Terms of Service
                </Link>{" "}
                |{" "}
                <Link to="/disclaimer" className="text-accent hover:underline">
                  Disclaimer
                </Link>
              </p>
            </div>

          </div>
        </div>

        {/* Back to Top Button */}
        <div className="flex justify-center pb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={scrollToTop}
            className="group"
          >
            <ArrowUp className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform duration-300" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
