import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer id="contact" className="bg-dark-black text-light-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <Logo />
            <p className="mt-4 text-gray-300">
              Les meilleurs burgers de la ville, préparés avec passion et des ingrédients frais.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary-yellow">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-secondary-yellow transition-all-300">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/#story" className="text-gray-300 hover:text-secondary-yellow transition-all-300">
                  Notre Histoire
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-300 hover:text-secondary-yellow transition-all-300">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="text-gray-300 hover:text-secondary-yellow transition-all-300">
                  Avis
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-secondary-yellow">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300">
                <MapPin size={20} className="text-primary-red" />
                <span>123 Rue du Burger, 75001 Paris</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone size={20} className="text-primary-red" />
                <span>01 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail size={20} className="text-primary-red" />
                <span>contact@burgerkinghouse.fr</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="font-bold mb-3">Suivez-nous</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-accent-blue p-2 rounded-full hover:bg-secondary-yellow transition-all-300 hover:scale-110"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="bg-accent-blue p-2 rounded-full hover:bg-secondary-yellow transition-all-300 hover:scale-110"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="bg-accent-blue p-2 rounded-full hover:bg-secondary-yellow transition-all-300 hover:scale-110"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Burger King House. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
