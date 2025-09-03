import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-yellow-400">Style Modern</h3>
            <p className="text-gray-300 mb-4">
              Toko online terpercaya untuk sandal dan sepatu berkualitas tinggi dengan harga terjangkau.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak Kami</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-400" />
                <span className="text-gray-300">+6283416787745</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <span className="text-gray-300">Alif.firmansyah@17.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400" />
                <span className="text-gray-300">Kademangan, Mojoagung, Jombang, Jawa Timur</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Link Cepat</h3>
            <div className="space-y-2">
              <a href="/" className="block text-gray-300 hover:text-yellow-400 transition-colors">Home</a>
              <a href="/products" className="block text-gray-300 hover:text-yellow-400 transition-colors">Produk</a>
              <a href="/about" className="block text-gray-300 hover:text-yellow-400 transition-colors">Tentang Kami</a>
              <a href="/contact" className="block text-gray-300 hover:text-yellow-400 transition-colors">Hubungi Kami</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 StepStyle. All rights reserved. Made with ❤️ for shoe lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;