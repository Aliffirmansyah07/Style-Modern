import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Headphones } from 'lucide-react';

const Contact: React.FC = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Halo StepStyle! Saya ingin bertanya tentang produk Anda.');
    window.open(`https://wa.me/6285808437771?text=${message}`, '_blank');
  };

  const handleEmailClick = () => {
    window.open('mailto:kuroseyuzuka@gmail.com', '_blank');
  };

  const handlePhoneClick = () => {
    window.open('tel:+6285808437771', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hubungi <span className="text-blue-600">Kami</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kami siap membantu Anda dengan senang hati. Jangan ragu untuk menghubungi kami 
            kapan saja untuk pertanyaan, saran, atau bantuan yang Anda butuhkan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h2>
              
              <div className="space-y-6">
                <div 
                  onClick={handlePhoneClick}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group"
                >
                  <div className="bg-blue-100 group-hover:bg-blue-200 p-3 rounded-full transition-colors">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Telepon</h3>
                    <p className="text-gray-600">+6285808437771</p>
                    <p className="text-sm text-gray-500">Klik untuk menelepon</p>
                  </div>
                </div>

                <div 
                  onClick={handleEmailClick}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer group"
                >
                  <div className="bg-yellow-100 group-hover:bg-yellow-200 p-3 rounded-full transition-colors">
                    <Mail className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">kuroseyuzuka@gmail.com</p>
                    <p className="text-sm text-gray-500">Klik untuk mengirim email</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg">
                  <div className="bg-green-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Alamat</h3>
                    <p className="text-gray-600">Jakarta, Indonesia</p>
                    <p className="text-sm text-gray-500">Pengiriman ke seluruh Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Clock className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Jam Operasional</h2>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700 font-medium">Senin - Jumat</span>
                  <span className="text-gray-600">09:00 - 17:00 WIB</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700 font-medium">Sabtu</span>
                  <span className="text-gray-600">09:00 - 15:00 WIB</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700 font-medium">Minggu</span>
                  <span className="text-red-500 font-medium">Tutup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact */}
          <div className="space-y-8">
            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-lg p-8 text-white">
              <div className="text-center">
                <MessageCircle className="h-16 w-16 mx-auto mb-6 text-green-100" />
                <h2 className="text-2xl font-bold mb-4">Chat Langsung dengan Kami</h2>
                <p className="text-green-100 mb-6 leading-relaxed">
                  Butuh bantuan cepat? Chat langsung dengan customer service kami melalui WhatsApp. 
                  Kami siap membantu Anda 24/7!
                </p>
                <button
                  onClick={handleWhatsAppClick}
                  className="bg-white text-green-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 font-semibold text-lg transform hover:scale-105"
                >
                  Chat via WhatsApp
                </button>
              </div>
            </div>

            {/* Customer Service */}
          </div>
        </div>

        {/* FAQ Section */}
      </div>
    </div>
  );
};

export default Contact;