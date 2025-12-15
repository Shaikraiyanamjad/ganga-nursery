import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Plants", href: "#plants" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const plantCategories = [
  "Indoor Plants",
  "Outdoor Plants",
  "Flowering Plants",
  "Medicinal Plants",
  "Fruit Plants",
  "Decorative Plants",
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="section-container py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className="flex items-center gap-2 group"
              aria-label="Home"
            >
              <img
                src="/logof.png"
                alt="Company Logo"
                className="
      h-[100px] w-auto
      sm:h-[100px]
      md:h-[100px]
      lg:h-[100px]
      xl:h-[100px]
      transition-transform duration-300
      group-hover:scale-105
      object-contain
    "
                loading="lazy"
              />
            </a>
            <p className="text-primary-foreground/75 leading-relaxed mb-4">
              Your trusted partner for organic plants and professional gardening
              services. Growing green dreams since 2008.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/75 hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant Categories */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              Our Plants
            </h4>
            <ul className="space-y-2">
              {plantCategories.map((category) => (
                <li key={category}>
                  <a
                    href="#plants"
                    className="text-primary-foreground/75 hover:text-secondary transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-secondary" />
                <span className="text-primary-foreground/75 text-sm">
                  H.No 4-10-25, Rajanpet Road, Rajampeta Road, Rajampet,
                  Sangareddy – 502001, Telangana
                </span>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-primary-foreground/75 hover:text-secondary transition-colors"
                >
                  <Phone className="h-5 w-5 text-secondary" />
                  <span>+91 98765 43210</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ganganursery.com"
                  className="flex items-center gap-3 text-primary-foreground/75 hover:text-secondary transition-colors"
                >
                  <Mail className="h-5 w-5 text-secondary" />
                  <span>info@ganganursery.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="section-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>
            © {new Date().getFullYear()} Ganga Nursery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
