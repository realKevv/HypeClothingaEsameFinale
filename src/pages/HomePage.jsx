import React from 'react'
import { prodotti } from '../data/mockData'
import ProductCard from '../components/ProductCard'
import newsData from '../data/newsData'
import ArticleCard from '../components/ArticleCard'
import StoreLocator from '../components/StoreLocator'
import { useSearchParams } from 'react-router-dom';

const HomePage = () => {
    const homeBg = '/assets/homePagebg.jpg'
    const [searchParams, setSearchParams] = useSearchParams();
    const searchTerm = searchParams.get('q') || "";

    const handleSearchChange = (value) => {
        if (value) {
            setSearchParams({ q: value });
        } else {
            setSearchParams({});
        }
    };

    const prodottiFiltrati = prodotti.filter((item) => {
        const cercaPerNome = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const cercaPerBrand = item.brand.toLowerCase().includes(searchTerm.toLowerCase());
        return cercaPerNome || cercaPerBrand;
    });

    return (
        <div className='w-full relative min-h-screen font-raleway'>
            {/* 1. HERO SECTION */}
            <div className='relative h-[100vh] w-full bg-black'>
                <img src={homeBg} alt="Hero Background" className="w-full h-full object-cover opacity-60" />
                <div className='absolute inset-0 flex flex-col items-center justify-center text-white px-4 text-center'>
                    <h1 className='text-5xl md:text-7xl font-bold mb-4 uppercase'>ESAME STORE</h1>
                    <p className='text-lg md:text-xl tracking-[0.3em] uppercase mb-8'>Premium Sneakers & Streetwear</p>
                    <div className='w-full max-w-xl'>
                        <input
                            type="text"
                            placeholder="Cerca brand o modello..."
                            className='w-full p-4 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white placeholder-white/70 text-lg focus:outline-none focus:bg-white/20 transition-all text-center'
                            value={searchTerm}
                            onChange={(e) => handleSearchChange(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* 2. RISULTATI RICERCA (Appaiono solo se scrivi) */}
            {searchTerm.trim() !== "" && (
                <div className="max-w-7xl mx-auto p-12 animate-slide-in-right bg-white">
                    <div className='flex justify-between items-end mb-10 border-b border-gray-200 pb-4'>
                        <h2 className="text-2xl font-bold uppercase tracking-widest">Risultati per: {searchTerm}</h2>
                        <p className="text-gray-400 text-sm uppercase">{prodottiFiltrati.length} prodotti</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {prodottiFiltrati.length > 0 ? (
                            prodottiFiltrati.map((item) => <ProductCard key={item.id} item={item} />)
                        ) : (
                            <p className="col-span-full text-center py-10 text-gray-400">Nessun prodotto trovato.</p>
                        )}
                    </div>
                </div>
            )}

            {/* 2.5 CONSIGLIATI SECTION */}
            <div className="container mx-auto px-4 py-16">
                <div className="flex justify-between items-end mb-10 border-b border-gray-100 pb-4">
                    <h2 className="text-2xl font-bold uppercase tracking-widest">Consigliati per te</h2>
                    <span className="text-gray-400 text-xs uppercase tracking-widest">Top Picks</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {prodotti.slice(0, 3).map((item) => (
                        <div key={item.id} className="transform hover:-translate-y-2 transition-transform duration-300">
                            <ProductCard item={item} />
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. COLLEZIONI */}
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold mb-12 uppercase tracking-[0.2em]">SCOPRI LE COLLEZIONI</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="group relative h-[450px] overflow-hidden rounded-xl cursor-pointer flex items-center justify-center">
                        <img
                            src="/assets/sneakers.jpg"
                            alt="Sneakers"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500" />
                        <span className="relative z-10 text-white text-2xl font-bold tracking-[0.2em]">SNEAKERS</span>
                    </div>

                    <div className="group relative h-[450px] overflow-hidden rounded-xl cursor-pointer flex items-center justify-center">
                        <img src="/assets/abbigliamento.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500" />
                        <span className="relative z-10 text-white text-2xl font-bold tracking-[0.2em]">ABBIGLIAMENTO</span>
                    </div>

                    <div className="group relative h-[450px] overflow-hidden rounded-xl cursor-pointer flex items-center justify-center">
                        <img src="/assets/accessori.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500" />
                        <span className="relative z-10 text-white text-2xl font-bold tracking-[0.2em]">ACCESSORI</span>
                    </div>
                </div>
            </div>


            <div className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-bold uppercase tracking-[0.2em] text-center flex-1">Magazine</h2>
                        <button className="text-sm font-bold uppercase border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-all">
                            Vedi tutto
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {newsData.map((item) => (
                            <ArticleCard
                                key={item.id}
                                imageSrc={item.imageSrc}
                                category={item.category}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <StoreLocator />
        </div>


    )
}

export default HomePage