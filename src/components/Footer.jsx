import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Histoire', href: '#histoire' },
    { name: 'Programme', href: '#programme' },
    { name: 'Galerie', href: '#galerie' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">100</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">École Centenaire</h3>
                <p className="text-sm opacity-80">1925 - 2025</p>
              </div>
            </div>
            <p className="text-sm opacity-90 mb-4 max-w-md">
              Célébrons ensemble un siècle d'excellence éducative, d'innovation et de tradition. 
              100 ans d'histoire, des milliers d'élèves formés, un avenir prometteur.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-secondary hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-secondary hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="font-semibold mb-4 text-secondary">Liens rapides</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm opacity-90 hover:opacity-100 hover:text-secondary transition-all"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-secondary">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-secondary mt-1 flex-shrink-0" />
                <p className="text-sm opacity-90">
                  123 Avenue de l'Excellence<br />
                  75001 Paris, France
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <p className="text-sm opacity-90">+33 1 23 45 67 89</p>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-secondary flex-shrink-0" />
                <p className="text-sm opacity-90">centenaire@ecole.fr</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-80">
              © 2025 École Centenaire. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Mentions légales
              </a>
              <a href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Politique de confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

