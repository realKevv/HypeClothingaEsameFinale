import React, { useState } from 'react'

const HeaderProduct = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='w-full relative font-raleway'>

            <div className="relative h-[650px] w-full">
                <img src="/assets/hero-background.jpg" alt="background" className="w-full h-full object-cover" />

                <div className='absolute inset-0 flex flex-col items-center justify-center pb-32'>
                    <h1 className='text-white text-[42px] font-bold  tracking-wider'>Abbigliamento</h1>
                    <p className='text-white text-[16px] mt-2 tracking-wide'>Home</p>
                </div>

                <div className="absolute bottom-8 left-0 right-0 w-[96%] max-w-[1800px] mx-auto bg-white p-8 rounded-lg shadow-xl z-10 " >

                    <div className={`relative overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px]' : 'max-h-24'}`}>

                        <div className="max-w-3xl mx-auto">
                            <p className="text-black text-[18px] font-raleway leading-relaxed text-center px-3">
                                Tutto il meglio dell'abbigliamento Hype in edizione limitata e autentico 100%. Scopri migliaia di prodotti tra giacche, felpe, magliette, pantaloni e camicie dei più importanti brands della moda streetwear e di lusso.
                            </p>
                        </div>

                        {!isOpen && (
                            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-white to-transparent" />
                        )}
                    </div>

                    <div className="flex justify-center mt-4">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex items-center gap-2 text-black text-[14px] font-bold uppercase tracking-widest hover:opacity-60 transition-opacity"
                        >
                            {isOpen ? '' : ''}
                            <svg
                                className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-[96%] max-w-[1800px] mx-auto mt-10">
            </div>

        </div>
    )
}

export default HeaderProduct