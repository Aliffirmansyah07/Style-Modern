import React, { useState } from 'react';
import { Product } from '../types/Product';
import { X, MessageCircle } from 'lucide-react';

interface OrderModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

interface OrderForm {
  name: string;
  phone: string;
  address: string;
  shipping: string;
  payment: string;
}

const OrderModal: React.FC<OrderModalProps> = ({ product, isOpen, onClose }) => {
  const [orderForm, setOrderForm] = useState<OrderForm>({
    name: '',
    phone: '',
    address: '',
    shipping: '',
    payment: ''
  });

  if (!isOpen || !product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*PESANAN BARU - STEPSTYLE*\n\n` +
      `*Produk:* ${product.name}\n` +
      `*Harga:* ${formatPrice(product.price)}\n` +
      `*Kategori:* ${product.category === 'sandal' ? 'Sandal' : 'Sepatu'}\n\n` +
      `*DATA PEMBELI:*\n` +
      `• Nama: ${orderForm.name}\n` +
      `• Telepon: ${orderForm.phone}\n` +
      `• Alamat: ${orderForm.address}\n` +
      `• Jasa Pengiriman: ${orderForm.shipping}\n` +
      `• Metode Pembayaran: ${orderForm.payment}\n\n` +
      `Terima kasih sudah berbelanja di StepStyle! 🛍️`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6285808437771?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
    
    // Reset form
    setOrderForm({
      name: '',
      phone: '',
      address: '',
      shipping: '',
      payment: ''
    });
  };

  const isFormValid = Object.values(orderForm).every(value => value.trim() !== '');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Form Pemesanan</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        
        <div className="p-6">
          {/* Product Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                <p className="text-blue-600 font-bold">{formatPrice(product.price)}</p>
              </div>
            </div>
          </div>

          {/* Order Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap *
              </label>
              <input
                type="text"
                name="name"
                value={orderForm.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Telepon *
              </label>
              <input
                type="tel"
                name="phone"
                value={orderForm.phone}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="08xxxxxxxxxx"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alamat Lengkap *
              </label>
              <textarea
                name="address"
                value={orderForm.address}
                onChange={handleInputChange}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota, Kode Pos"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jasa Pengiriman *
              </label>
              <select
                name="shipping"
                value={orderForm.shipping}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="">Pilih jasa pengiriman</option>
                <option value="JNE">JNE</option>
                <option value="J&T Express">J&T Express</option>
                <option value="SiCepat">SiCepat</option>
                <option value="Pos Indonesia">Pos Indonesia</option>
                <option value="Ninja Express">Ninja Express</option>
                <option value="AnterAja">AnterAja</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Metode Pembayaran *
              </label>
              <select
                name="payment"
                value={orderForm.payment}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="">Pilih metode pembayaran</option>
                <option value="Transfer Bank">Transfer Bank</option>
                <option value="COD (Cash on Delivery)">COD (Cash on Delivery)</option>
                <option value="DANA">DANA</option>
                <option value="OVO">OVO</option>
                <option value="GoPay">GoPay</option>
                <option value="ShopeePay">ShopeePay</option>
              </select>
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`flex-1 px-6 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors duration-200 ${
                  isFormValid
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <MessageCircle className="h-5 w-5" />
                <span>Kirim ke WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;