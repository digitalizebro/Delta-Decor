import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Delta <span className="text-amber-400">Decor</span>
            </h3>
            <p className="text-gray-400 mb-4">
              We design spaces that tell your story. Creating beautiful,
              functional interiors since 2018.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/_delta_decor_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Residential Interiors</li>
              <li>Modular Kitchen</li>
              <li>Living Room Design</li>
              <li>Bedroom Design</li>
              <li>Space Planning</li>
              <li>Renovation</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <span className="text-sm">
                  Plot No 3, 4th Main Rd, Rose Nagar, Kovilambakkam, Chennai,
                  Tamil Nadu 600129
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <a
                  href="tel:+919790461045"
                  className="text-gray-400 hover:text-amber-400 transition-colors"
                >
                  +91 97904 61045
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <a
                  href="mailto:deltadecor23@gmail.com"
                  className="text-gray-400 hover:text-amber-400 transition-colors"
                >
                  deltadecor23@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2026 Delta Decor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
