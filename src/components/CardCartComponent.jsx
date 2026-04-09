import { Card, Button, ButtonGroup } from "flowbite-react";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../contexts/CartContext";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CardCartComponent() {
  const { cart, addQty, minQty, deleteAll, deleteProduct } = useContext(CartContext);
  const navigate = useNavigate();
  const [isCheckoutView, setIsCheckoutView] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Hitung total
  const totalProductPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const appFee = totalProductPrice * 0.11;
  const totalPay = totalProductPrice + appFee;

  // Jika showSuccessModal aktif, kosongkan keranjang & redirect setelah 2 detik
  useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        deleteAll(); 
        navigate("/"); 
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessModal, deleteAll, navigate]);

  return (
    <Card className="block mx-auto w-4xl mt-20">
      {showSuccessModal && (
        <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900">Pembelian Berhasil!</h3>
            <p className="text-gray-500 text-sm mt-2">Pesanan Anda telah diproses.</p>
            <div className="mt-4 text-xs text-gray-400">Akan kembali ke halaman utama dalam 2 detik...</div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h5 className="text-xl font-bold text-gray-900 dark:text-white">
          {isCheckoutView ? "Checkout" : "Keranjang"}
        </h5>
        {isCheckoutView ? (
          <button
            onClick={() => setIsCheckoutView(false)}
            className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            ← Kembali ke Keranjang
          </button>
        ) : (
          <div onClick={deleteAll} className="text-sm font-medium text-red-600 hover:underline dark:text-red-500 cursor-pointer">
            Hapus Semua
          </div>
        )}
      </div>

      {isCheckoutView ? (
        <>
          {/* Daftar Item */}
          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <img
                    alt={item.title}
                    src={item.image}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">x{item.qty}</p>
                  </div>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ${(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>

          {/* Detail Pembayaran */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h6 className="font-semibold text-gray-900 dark:text-white mb-2">Detail Pembayaran</h6>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total Harga Produk</span>
                <span className="font-medium">${totalProductPrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Biaya Aplikasi</span>
                <span className="font-medium">${appFee}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                <span className="font-bold">Total Harga Bayar</span>
                <span className="font-bold text-green-600">${totalPay}</span>
              </div>
            </div>
          </div>

          
          <div className="flex justify-end">
            <Button
              color="success"
              onClick={() => setShowSuccessModal(true)} 
              className="px-8 py-3 text-sm font-medium"
            >
              Selesaikan Pembayaran
            </Button>
          </div>
        </>
      ) : (
        //KERANJANG
        <>
          <div className="flow-root">
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {cart.map((item) => (
                <li className="py-3 sm:py-4" key={item.id}>
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt={item.title || "Product"}
                        height="50"
                        src={item.image}
                        width="50"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">x{item.qty}</p>
                    </div>
                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                      ${(item.price * item.qty)}
                    </div>
                    <div className="flex justify-center">
                      <ButtonGroup outline>
                        <Button onClick={() => minQty(item.id)}>
                          <FaMinus className="me-2 h-4 w-4" />
                        </Button>
                        <Button disabled>{item.qty}</Button>
                        <Button onClick={() => addQty(item.id)}>
                          <FaPlus className="me-3 h-4 w-4" />
                        </Button>
                      </ButtonGroup>
                      <FaTrash
                        onClick={() => deleteProduct(item.id)}
                        className="text-red-600 text-xl ms-2 mt-2 cursor-pointer"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          
          {cart.length > 0 && (
            <div className="flex justify-end mt-6 my-3">
              <Button
                color="green"
                onClick={() => setIsCheckoutView(true)}
              >
                Checkout
              </Button>
            </div>
          )}
        </>
      )}
    </Card>
  );
}