import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ item }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/prodotto/${item.id}`)}
            className="group flex flex-col h-full cursor-pointer"
        >
            <div className="overflow-hidden bg-gray-100 mb-4 rounded-md p-5">
                <img
                    src={typeof item.image === 'string' ? item.image : item.image.main}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="flex flex-col flex-grow">
                <h3 className="text-[14px] font-bold uppercase tracking-wide">
                    {item.brand}
                </h3>
                <p className="text-[14px] text-gray-600 truncate mb-2">
                    {item.name}
                </p>
                <p className="text-[16px] font-bold">
                    {item.price} €
                </p>
            </div>
        </div>
    );
};

export default ProductCard;