import { motion } from "framer-motion";
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-bold mb-4">Rajpurohit Events</h3>
            <p className="font-body text-secondary-foreground/80 mb-4">
              Taste of Rajasthan. Events for every occasion.
            </p>
            <p className="font-body text-sm text-secondary-foreground/60">
              Family-run since 1995, bringing authentic Rajasthani flavors and hospitality to every celebration.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-body font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("#about")}
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  data-testid="footer-link-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#services")}
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  data-testid="footer-link-services"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#cuisine")}
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  data-testid="footer-link-cuisine"
                >
                  Cuisine
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#gallery")}
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  data-testid="footer-link-gallery"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-body font-semibold mb-4">Services</h4>
            <ul className="space-y-2 font-body text-sm">
              <li className="text-secondary-foreground/80">Wedding Planning</li>
              <li className="text-secondary-foreground/80">Corporate Events</li>
              <li className="text-secondary-foreground/80">Rajasthani Catering</li>
              <li className="text-secondary-foreground/80">Event Management</li>
              <li className="text-secondary-foreground/80">Décor & Setup</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-body font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 font-body text-sm">
              <p className="text-secondary-foreground/80">
                <a
                  href="tel:+919680490601"
                  className="hover:text-secondary-foreground transition-colors"
                  data-testid="footer-phone-1"
                >
                  +91 96804 90601
                </a>
              </p>
              <p className="text-secondary-foreground/80">
                <a
                  href="tel:+919414135795"
                  className="hover:text-secondary-foreground transition-colors"
                  data-testid="footer-phone-2"
                >
                  +91 94141 35795
                </a>
              </p>
              <p className="text-secondary-foreground/80">
                <a
                  href="https://wa.me/919680490601"
                  className="hover:text-secondary-foreground transition-colors"
                  data-testid="footer-whatsapp"
                >
                  WhatsApp Us
                </a>
              </p>
              <p className="text-secondary-foreground/80">Gujarat & Rajasthan</p>
            </div>
          </motion.div>
        </div>

        {/* Social Links and Copyright */}
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
          <div className="flex justify-center space-x-6 mb-4">
            <a
              href="#"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
              data-testid="social-facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
              data-testid="social-instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
              data-testid="social-youtube"
            >
              <Youtube className="w-6 h-6" />
            </a>
            <a
              href="https://wa.me/919680490601"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
              data-testid="social-whatsapp"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.588" />
              </svg>
            </a>
          </div>
          <p className="font-body text-sm text-secondary-foreground/60">
            © 2024 Rajpurohit Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
