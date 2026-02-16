import React from 'react';
import { FaStar, FaMapMarkerAlt, FaDirections, FaExternalLinkAlt } from 'react-icons/fa';

const StoreLocator = () => {
    return (
        <section className="w-full bg-white py-20 border-t border-gray-100 mt-16 font-raleway">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest mb-4">
                        Vieni a Trovarci
                    </h2>
                    <div className="w-24 h-1 bg-black mx-auto"></div>
                </div>

                <div className="relative min-h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.5694247291176!2d12.476721976562492!3d41.90905197123792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f61a15f9b407f%3A0x464c4c23f26038a8!2sVia%20del%20Babuino%2C%20178%2C%2000187%20Roma%20RM!5e0!3m2!1sit!2sit!4v1707567891234!5m2!1sit!2sit"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mappa Hype Clothinga"
                        className="absolute inset-0 w-full h-full"
                    ></iframe>

                    {/* INFO CARD - LEFT */}
                    <div className="absolute bottom-2 left-9 z-20 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-2xl max-w-sm">
                        <div className="mb-4">
                            <h3 className="text-xl font-bold uppercase tracking-wide mb-2">Hype Clothinga</h3>
                            <div className="flex items-start text-gray-600 gap-2 mb-4">
                                <FaMapMarkerAlt className="text-red-600 mt-1 flex-shrink-0" />
                                <p className="text-sm font-medium">Via del Babuino, 178, 00187 Roma RM</p>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-2xl font-bold">4.9</span>
                                <div className="flex text-yellow-500 text-lg">
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                </div>
                                <span className="text-gray-500 text-xs ml-1">(1.168 recensioni)</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <a
                                href="https://www.google.com/maps/dir//Hype+Clothinga+Via+del+Babuino,+178+00187+Roma+RM"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-lg font-bold uppercase tracking-wider text-xs hover:bg-zinc-800 transition-all shadow-lg"
                            >
                                <FaDirections className="text-sm" />
                                Indicazioni Stradali
                            </a>

                            <a
                                href="https://www.google.com/maps/place/Hype+Clothinga/@41.909052,12.476722,17z/data=!3m1!4b1!4m6!3m5!1s0x132f61a15f9b407f:0x464c4c23f26038a8!8m2!3d41.909052!4d12.4792969!16s%2Fg%2F11h0_1q0_?entry=ttu"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 text-gray-600 font-bold uppercase tracking-wider text-xs hover:text-black transition-colors"
                            >
                                Mappa Completa <FaExternalLinkAlt className="text-xs" />
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default StoreLocator;
