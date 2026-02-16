import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { prodotti } from '../data/mockData';
import StoreLocator from '../components/StoreLocator';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { useCart } from '../context/CartContext';

const ProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = prodotti.find(p => p.id === parseInt(id));

    const [selectedSize, setSelectedSize] = useState(null);
    const [error, setError] = useState(false);
    const [paymentOpen, setPaymentOpen] = useState(false);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [shippingOpen, setShippingOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <h2 className="text-2xl font-bold mb-4">Prodotto non trovato</h2>
                <button
                    onClick={() => navigate('/')}
                    className="text-white bg-black px-6 py-2 rounded uppercase font-bold"
                >
                    Torna alla Home
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!selectedSize) {
            setError(true);
            setTimeout(() => setError(false), 2000);
            return;
        }

        addToCart(product, selectedSize);

        setToastMessage(`${product.name} - Taglia: ${selectedSize}`);
        setShowToast(true);
        setSelectedSize(null);
    };

    return (
        <div className="container mx-auto px-4 py-10 font-raleway mt-10">
            <button
                onClick={() => navigate('/abbigliamento')}
                className="mb-8 text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
            >
                ← Torna Indietro
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative bg-gray-50 rounded-lg overflow-hidden aspect-square">
                    {(() => {
                        const images = typeof product.image === 'string'
                            ? [product.image]
                            : Object.values(product.image);

                        const hasMultipleImages = images.length > 1;

                        return (
                            <>
                                <img
                                    src={images[currentImageIndex]}
                                    alt={`${product.name} - ${currentImageIndex + 1}`}
                                    className="w-full h-full object-contain p-8 mix-blend-multiply"
                                />

                                {hasMultipleImages && (
                                    <>
                                        <button
                                            onClick={() => setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length)}
                                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => setCurrentImageIndex((currentImageIndex + 1) % images.length)}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>

                                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                            {images.map((_, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setCurrentImageIndex(index)}
                                                    className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex
                                                        ? 'bg-black w-8'
                                                        : 'bg-gray-400 hover:bg-gray-600'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </>
                        );
                    })()}
                </div>

                <div className="flex flex-col justify-center">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">
                        {product.brand}
                    </h2>
                    <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                        {product.name}
                    </h1>
                    <p className="text-2xl font-bold mb-8">
                        {product.price} €
                    </p>

                    <div className="mb-8">
                        <label htmlFor="size-select" className="text-xs font-bold uppercase tracking-widest mb-3 block">Seleziona Taglia</label>
                        <select
                            id="size-select"
                            value={selectedSize || ''}
                            onChange={(e) => {
                                setSelectedSize(e.target.value);
                                setError(false);
                            }}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg font-bold text-sm uppercase focus:border-black focus:outline-none transition-colors bg-white"
                        >
                            <option value="" disabled>Seleziona una taglia</option>
                            {product.sizes.map(size => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                        {error && (
                            <p className="text-red-500 text-xs font-bold uppercase mt-2 animate-pulse">
                                ! Seleziona una taglia per continuare
                            </p>
                        )}
                    </div>


                    {/* ACCORDIONS */}
                    <div className="mb-8 border-t border-gray-200 pt-6">
                        <div className="border-b border-gray-200">
                            <button
                                onClick={() => setPaymentOpen(!paymentOpen)}
                                className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xs font-bold uppercase tracking-widest">Metodi di pagamento</span>
                                <svg
                                    className={`w-4 h-4 transition-transform ${paymentOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {paymentOpen && (
                                <div className="pb-4 px-2 text-sm text-gray-600">
                                    <p className="mb-3">Per gli acquisti online Hype Clothinga accetta i seguenti metodi di pagamento:</p>
                                    <ul className="list-disc list-inside space-y-1">
                                        <li>Carte di pagamento</li>
                                        <li>Masterpass</li>
                                        <li>Bonifico Bancario</li>
                                        <li>Pagamento a rate</li>
                                        <li>Cryptovalute</li>
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="border-b border-gray-200">
                            <button
                                onClick={() => setDetailsOpen(!detailsOpen)}
                                className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xs font-bold uppercase tracking-widest">Dettagli Prodotto</span>
                                <svg
                                    className={`w-4 h-4 transition-transform ${detailsOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {detailsOpen && (
                                <div className="pb-4 px-2 text-sm text-gray-600 space-y-2">
                                    <div className="flex justify-between">
                                        <span className="font-semibold">Data di rilascio:</span>
                                        <span>13 giugno 2024</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold">Codice prodotto:</span>
                                        <span>KSSMSJG</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="border-b border-gray-200">
                            <button
                                onClick={() => setShippingOpen(!shippingOpen)}
                                className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xs font-bold uppercase tracking-widest">Spedizione</span>
                                <svg
                                    className={`w-4 h-4 transition-transform ${shippingOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {shippingOpen && (
                                <div className="pb-4 px-2 text-sm text-gray-600">
                                    <p><span className="font-semibold">Elaborazione ordine:</span> 2-10 giorni lavorativi</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full bg-black text-white py-4 uppercase font-bold tracking-widest hover:bg-gray-800 transition-colors"
                    >
                        Aggiungi al Carrello
                    </button>

                    <div className="mt-8 pt-8 border-t text-sm text-gray-500 leading-relaxed">
                        <p>
                            Prodotto autentico 100%. Spedizione rapida e reso gratuito entro 14 giorni.
                        </p>
                    </div>
                </div>
            </div>



            <div className='flex-1 text-color-grey text-center border-t p-4 border-gray-200 border-b border-gray-200'>
                <p>Supreme Box Logo Hooded Sweatshirt (FW25) Cyan - Felpa con cappuccio e tasca anteriore a marsupio. I dettagli includono il logo Supreme ricamato sul petto e una grafica ricamata sulla manica.</p>
            </div>

            <div className="w-full bg-gray-50 py-16 mt-8">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-widest text-center mb-10">
                        Ti potrebbe piacere
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {prodotti
                            .filter(p => p.id !== product.id)
                            .slice(0, 4)
                            .map(item => (
                                <ProductCard
                                    key={item.id}
                                    item={item}
                                    onAddToCart={(prod, size) => {
                                        setToastMessage(`${prod.name} - Taglia ${size}`);
                                        setShowToast(true);
                                    }}
                                />
                            ))}
                    </div>
                </div>
            </div>

            <StoreLocator />

            {showToast && (
                <Toast
                    message={toastMessage}
                    onClose={() => setShowToast(false)}
                />
            )}
        </div>
    );
};

export default ProductPage;
