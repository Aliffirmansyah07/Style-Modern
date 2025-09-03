import React from 'react';
import { Target, Heart, Award, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tentang <span className="text-blue-600">Style Modern</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Kami adalah toko online terpercaya yang menyediakan koleksi sandal dan sepatu berkualitas tinggi 
            dengan desain modern dan harga terjangkau untuk semua kalangan.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  StepStyle didirikan dengan visi untuk memberikan akses kepada semua orang terhadap 
                  sandal dan sepatu berkualitas tinggi dengan harga yang terjangkau. Kami percaya bahwa 
                  setiap langkah adalah bagian dari perjalanan hidup yang berharga.
                </p>
                <p>
                  Sejak berdiri, kami telah berkomitmen untuk menyediakan produk-produk pilihan yang 
                  tidak hanya nyaman digunakan, tetapi juga mencerminkan gaya dan kepribadian unik 
                  setiap pelanggan.
                </p>
                <p>
                  Dengan pengalaman bertahun-tahun di industri fashion footwear, kami memahami 
                  kebutuhan dan keinginan pelanggan akan produk yang berkualitas, stylish, dan 
                  sesuai dengan budget.
                </p>
              </div>
            </div>
            <div className="lg:h-full">
              <img
                src="https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="About StepStyle"
                className="w-full h-64 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <div className="bg-blue-600 text-white rounded-lg p-8 lg:p-12">
            <div className="flex items-center mb-6">
              <Target className="h-8 w-8 text-yellow-400 mr-3" />
              <h2 className="text-3xl font-bold">Visi Kami</h2>
            </div>
            <p className="text-lg leading-relaxed text-blue-100">
              Menjadi destinasi utama untuk sandal dan sepatu berkualitas di Indonesia, 
              memberikan pengalaman berbelanja yang menyenangkan dan memuaskan bagi 
              setiap pelanggan dengan menghadirkan produk-produk terbaik yang sesuai 
              dengan gaya hidup modern.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-yellow-500 text-white rounded-lg p-8 lg:p-12">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 text-white mr-3" />
              <h2 className="text-3xl font-bold">Misi Kami</h2>
            </div>
            <ul className="space-y-3 text-lg text-yellow-100">
              <li>• Menyediakan produk berkualitas tinggi dengan harga terjangkau</li>
              <li>• Memberikan pelayanan pelanggan yang excellent</li>
              <li>• Menghadirkan inovasi dalam dunia fashion footwear</li>
              <li>• Membangun kepercayaan jangka panjang dengan pelanggan</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;