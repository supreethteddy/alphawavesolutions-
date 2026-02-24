import ContactModal from "@/components/ContactModal";
import { useState } from "react";
import { MessageSquare } from "lucide-react";

const FloatingCTAButton = () => {
    const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  return (
    <div className="fixed bottom-24 right-4 sm:bottom-32 sm:right-6 z-50">
        <button 
          onClick={() => setIsQuoteModalOpen(true)}
          className="group peer relative p-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          aria-label="Contact us"
        >
          <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7" />
          
          {/* Ripple Effect */}
          <div className="absolute inset-0 rounded-full bg-accent opacity-0 group-hover:opacity-20 group-hover:scale-150 transition-all duration-500"></div>
          
          {/* Tooltip - Hidden on mobile */}
          <div className="hidden sm:block absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg invisible group-hover:visible whitespace-nowrap">
            Get a Quote
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
          </div>
        </button>
        <ContactModal open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen} />
    </div>
  )
}

export default FloatingCTAButton
