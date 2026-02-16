import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft } from 'react-icons/fa';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center font-raleway">
                <div className="max-w-md mx-auto">
                    <div className="mb-6 bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold mb-4 uppercase tracking-wider">Il tuo carrello è vuoto</h2>
                    <p className="text-gray-500 mb-10">Sembra che tu non abbia ancora aggiunto nulla al tuo carrello.</p>
                    <button
                        onClick={() => navigate('/abbigliamento')}
                        className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
                    >
                        Inizia lo shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 font-raleway">
            <div className="flex items-center gap-4 mb-10">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <FaArrowLeft />
                </button>
                <h1 className="text-3xl font-bold uppercase tracking-widest">Carrello</h1>
                <span className="text-gray-400 font-medium ml-2">({cartItems.length} articoli)</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.map((item) => (
                        <div key={`${item.id}-${item.selectedSize}`} className="flex flex-col sm:flex-row gap-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
                            <div className="w-full sm:w-40 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                    src={typeof item.image === 'string' ? item.image : item.image.main}
                                    alt={item.name}
                                    className="w-full h-full object-contain p-4 mix-blend-multiply"
                                />
                            </div>

                            <div className="flex-grow flex flex-col justify-between py-1">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold uppercase">{item.brand}</h3>
                                        <button
                                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                        >
                                            <FaTrash size={16} />
                                        </button>
                                    </div>
                                    <p className="text-gray-600 mb-4 line-clamp-1">{item.name}</p>
                                    <div className="flex items-center gap-4 text-sm font-bold">
                                        <span className="bg-gray-100 px-3 py-1 rounded text-xs uppercase">Taglia: {item.selectedSize}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-end mt-6 sm:mt-0">
                                    <div className="flex items-center border border-gray-200 rounded-lg">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                                            className="p-2 hover:bg-gray-50 text-gray-600 transition-colors"
                                        >
                                            <FaMinus size={12} />
                                        </button>
                                        <span className="px-4 font-bold min-w-[40px] text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                                            className="p-2 hover:bg-gray-50 text-gray-600 transition-colors"
                                        >
                                            <FaPlus size={12} />
                                        </button>
                                    </div>
                                    <div className="text-xl font-bold">
                                        {(parseFloat(item.price) * item.quantity).toFixed(2)} €
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="flex justify-start pt-4">
                        <button
                            onClick={clearCart}
                            className="text-sm font-bold text-red-500 uppercase tracking-widest hover:text-red-700 transition-colors border-b border-red-500"
                        >
                            Svuota carrello
                        </button>
                    </div>
                </div>

                {/* Riepilogo Ordine */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm sticky top-28">
                        <h2 className="text-xl font-bold uppercase tracking-widest mb-8 pb-4 border-b border-gray-100">Riepilogo</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotale</span>
                                <span>{cartTotal.toFixed(2)} €</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Spedizione</span>
                                <span className="text-green-600 font-bold uppercase text-xs">Gratuita</span>
                            </div>
                        </div>

                        <div className="flex justify-between text-2xl font-bold mb-10 pt-4 border-t border-gray-100">
                            <span>Totale</span>
                            <span>{cartTotal.toFixed(2)} €</span>
                        </div>

                        <button
                            className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors rounded-md shadow-lg"
                        >
                            Checkout
                        </button>

                        <div className="mt-8 pt-8 text-center border-t border-gray-50">
                            <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Pagamenti sicuri</p>
                            <div className="flex justify-center gap-4 opacity-50 grayscale">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 w-auto" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6 w-auto" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" alt="Paypal" className="h-4 w-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
