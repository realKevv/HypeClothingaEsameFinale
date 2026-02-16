import React from 'react';

const ArticleCard = ({ imageSrc, category, title, description }) => {


    return (
        <div className="group cursor-pointer flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 h-full">

            <div className="relative h-56 overflow-hidden bg-gray-200">
                <img
                    src={imageSrc}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                    {category || "News"}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-700 transition-colors">
                    {title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                    {description}
                </p>

            </div>

        </div>
    )
}

export default ArticleCard