import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-primary text-primary-foreground py-2 text-sm">
      <div className="section-container">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <a
              href="https://maps.google.com/?q=H.No+4-10-25,+Rajanpet+Road,+Rajampeta+Road,+Rajampet,+Sangareddy+502001"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-secondary transition-colors"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sangareddy, Telangana</span>
              <span className="sm:hidden">Location</span>
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 hover:text-secondary transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>+91 98765 43210</span>
            </a>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>Mon - Sun: 8:00 AM - 7:00 PM</span>
            </div>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-primary-foreground/10 px-3 py-1 rounded-full hover:bg-primary-foreground/20 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
