import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaEnvelope } from 'react-icons/fa';
import logo from '/assets/LogoNavbar.png';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 font-raleway mt-10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-center">
          <div>
            <Link to="/">
              <img src={logo} alt="Logo" className="h-8 w-auto mb-4" />
            </Link>
            <p className="text-gray-500 max-w-sm">
              La tua destinazione premium per sneakers, abbigliamento e accessori dei migliori brand internazionali.
            </p>
          </div>
          <div className="flex flex-col space-y-4">
            <h4 className="font-bold text-gray-900">ISCRIVITI ALLA NEWSLETTER</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="La tua email"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-l-md focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600"
              />
              <button className="bg-black text-white px-6 py-2 rounded-r-md hover:bg-red-600 transition-colors duration-300">
                UNISCITI
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-gray-100">
          <div>
            <h5 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Shop</h5>
            <ul className="space-y-2">
              <li><Link to="/sneakers" className="text-gray-600 hover:text-red-600 text-sm">Sneakers</Link></li>
              <li><Link to="/abbigliamento" className="text-gray-600 hover:text-red-600 text-sm">Abbigliamento</Link></li>
              <li><Link to="/accessori" className="text-gray-600 hover:text-red-600 text-sm">Accessori</Link></li>
              <li><Link to="/vintage" className="text-gray-600 hover:text-red-600 text-sm">Vintage</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Azienda</h5>
            <ul className="space-y-2">
              <li><Link to="/chi-siamo" className="text-gray-600 hover:text-red-600 text-sm">Chi Siamo</Link></li>
              <li><Link to="/lavora-con-noi" className="text-gray-600 hover:text-red-600 text-sm">Lavora con noi</Link></li>
              <li><Link to="/sostenibilita" className="text-gray-600 hover:text-red-600 text-sm">Sostenibilità</Link></li>
              <li><Link to="/magazine" className="text-gray-600 hover:text-red-600 text-sm">Magazine</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Servizio Clienti</h5>
            <ul className="space-y-2">
              <li><Link to="/contatti" className="text-gray-600 hover:text-red-600 text-sm">Contattaci</Link></li>
              <li><Link to="/spedizioini" className="text-gray-600 hover:text-red-600 text-sm">Spedizioni</Link></li>
              <li><Link to="/resi" className="text-gray-600 hover:text-red-600 text-sm">Resi e Rimborsi</Link></li>
              <li><Link to="/faq" className="text-gray-600 hover:text-red-600 text-sm">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Seguici</h5>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} ESAME Store. Tutti i diritti riservati.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-red-600">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-red-600">Termini e Condizioni</Link>
            <Link to="/cookies" className="hover:text-red-600">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
