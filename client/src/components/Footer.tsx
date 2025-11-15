import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  destinations: {
    title: "Destinations",
    links: [
      { label: "Asia", href: "#" },
      { label: "Europe", href: "#" },
      { label: "Africa", href: "#" },
      { label: "Americas", href: "#" },
      { label: "Oceania", href: "#" },
    ],
  },
  experiences: {
    title: "Experiences",
    links: [
      { label: "Adventure", href: "#" },
      { label: "Cultural Tours", href: "#" },
      { label: "Culinary", href: "#" },
      { label: "Wildlife", href: "#" },
      { label: "Wellness", href: "#" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Partners", href: "#" },
    ],
  },
  support: {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Safety", href: "#" },
      { label: "Cancellation", href: "#" },
      { label: "COVID-19", href: "#" },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {Object.values(footerLinks).map((section, index) => (
            <div key={index}>
              <h3 
                className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide"
                data-testid={`text-footer-heading-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-base"
                      data-testid={`link-${section.title.toLowerCase()}-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div 
            className="text-muted-foreground text-sm"
            data-testid="text-copyright"
          >
            © {new Date().getFullYear()} Rimigo. All rights reserved.
          </div>

          {/* Legal Links */}
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-privacy"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-terms"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-cookies"
            >
              Cookies
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-10 h-10 rounded-full bg-muted hover-elevate active-elevate-2 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label={social.label}
                data-testid={`link-social-${social.label.toLowerCase()}`}
              >
                <social.icon className="w-5 h-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
