import React, { useState, useEffect } from 'react';
import { prodotti as initialProducts } from '../data/mockData.js';
import ProductCard from '../components/ProductCard';
import StoreLocator from '../components/StoreLocator';
import HeaderProduct from './HeaderProduct';

const ClothingPage = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [cart, setCart] = useState([]);

    const addToCart = (product, size) => {
        const newItem = { ...product, selectedSize: size, cartId: Date.now() };
        setCart([...cart, newItem]);
        console.log("Prodotto aggiunto:", newItem);
    };

    const [sortedProducts, setSortedProducts] = useState([...initialProducts]);
    const [sortType, setSortType] = useState('recenti');

    useEffect(() => {
        let items = [...initialProducts];
        switch (sortType) {
            case 'prezzo-crescente':
                items.sort((a, b) => a.price - b.price);
                break;
            case 'prezzo-decrescente':
                items.sort((a, b) => b.price - a.price);
                break;
            case 'nome':
                items.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'recenti':
                items.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
                break;
            case 'meno-recenti':
                items.sort((a, b) => new Date(a.dateAdded) - new Date(b.dateAdded));
                break;
            default:
                break;
        }
        setSortedProducts(items);
    }, [sortType]);

    return (
        <div className='w-full relative font-raleway pb-20'>
            <HeaderProduct />

            <div className="w-[96%] max-w-[1800px] mx-auto mt-16">

                <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b pb-4 gap-4">
                    <p className="text-gray-500 uppercase text-xs tracking-widest">
                        {sortedProducts.length} Prodotti Trovati
                    </p>

                    <div className="flex items-center gap-4">
                        <label className="text-xs uppercase font-bold tracking-widest hidden sm:block">Ordina per:</label>
                        <select
                            className="bg-transparent border-none text-sm font-bold uppercase cursor-pointer focus:ring-0 outline-none"
                            onChange={(e) => setSortType(e.target.value)}
                            value={sortType}
                        >
                            <option value="recenti">Più recenti</option>
                            <option value="meno-recenti">Meno recenti</option>
                            <option value="prezzo-crescente">Prezzo: Basso - Alto</option>
                            <option value="prezzo-decrescente">Prezzo: Alto - Basso</option>
                            <option value="nome">Nome: A-Z</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {sortedProducts.map((item) => (
                        <ProductCard
                            key={item.id}
                            item={item}
                            onAddToCart={addToCart}
                        />
                    ))}
                </div>

            </div>

            <StoreLocator />

        </div>
    )
}

export default ClothingPage;