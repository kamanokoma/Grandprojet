// Nettoyage du code commenté et dupliqué : version propre ci-dessous
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../pages/AuthContext';
import { useTranslation } from 'react-i18next';
import logotBG from '../assets/logot.png';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLangChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="bg-[#280C75] text-white w-full fixed top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
          <img src={logotBG} alt="Logo Decouvre la Guinée" className="h-8 w-8 bg-white p-1 rounded-md" />
          <span className="text-xl font-bold">Decouvre la Guinée</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-teal-300 transition font-bold duration-200">{t('Accueil')}</Link>
          <Link to="/sejours" className="hover:text-teal-300 transition font-bold duration-200">{t('Séjours')}</Link>
          <Link to="/voyages" className="hover:text-teal-300 transition font-bold duration-200">{t('Voyages')}</Link>
          <Link to="/nos-services" className="hover:text-teal-300 transition font-bold duration-200">{t('Nos Services')}</Link>
          <Link to="/apropos" className="hover:text-teal-300 transition font-bold duration-200">{t('Apropos')}</Link>
        </nav>

        {/* Desktop Auth & Lang + Hamburger */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4">
            <select onChange={handleLangChange} value={i18n.language} className="bg-white text-[#280C75] px-2 py-1 rounded text-sm">
              <option value="fr">FR</option>
              <option value="en">EN</option>
            </select>
            {isAuthenticated ? (
              <>
                <span className="font-semibold">{t('Bonjour', { name: user?.nom || 'Utilisateur' })}</span>
                <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                  {t('Déconnexion')}
                </button>
              </>
            ) : (
              <>
                <Link to="/auth" className="border border-white hover:bg-white hover:text-[#280C75] text-white px-4 py-2 rounded text-sm font-semibold transition-colors">{t('Connexion')}</Link>
                <Link to="/auth" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">{t('Inscription')}</Link>
              </>
            )}
          </div>
          {/* Hamburger Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-[#280C75] absolute w-full`}>
        <nav className="flex flex-col items-center gap-4 py-6">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-teal-300 font-bold">{t('Accueil')}</Link>
          <Link to="/sejours" onClick={() => setIsMenuOpen(false)} className="hover:text-teal-300 font-bold">{t('Séjours')}</Link>
          <Link to="/voyages" onClick={() => setIsMenuOpen(false)} className="hover:text-teal-300 font-bold">{t('Voyages')}</Link>
          <Link to="/nos-services" onClick={() => setIsMenuOpen(false)} className="hover:text-teal-300 font-bold">{t('Nos Services')}</Link>
          <Link to="/apropos" onClick={() => setIsMenuOpen(false)} className="hover:text-teal-300 font-bold">{t('Apropos')}</Link>
          <hr className="w-3/4 border-gray-600 my-2" />
          {isAuthenticated ? (
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-10 py-2 rounded text-sm font-semibold transition-colors w-3/4 text-center">
              {t('Déconnexion')}
            </button>
          ) : (
            <>
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="border border-white hover:bg-white hover:text-[#280C75] text-white px-10 py-2 rounded text-sm font-semibold transition-colors w-3/4 text-center">{t('Connexion')}</Link>
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="bg-green-500 hover:bg-green-600 text-white px-10 py-2 rounded text-sm font-semibold transition-colors w-3/4 text-center">{t('Inscription')}</Link>
            </>
          )}
          
        </nav>
      </div>
    </header>
  );
};

export default Header;
