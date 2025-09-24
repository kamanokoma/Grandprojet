import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-[#280C75] text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-left">
          <div className="space-y-2">
            <Link to="/mentions-legales" className="hover:underline font-bold block">{t('Mentions-légales')}</Link>
            <Link to="/politique-de-confidentialite" className="hover:underline font-bold block">{t('Politique-de-confidentialiter')}</Link>
            <Link to="/conditions-generales" className="hover:underline font-bold block">{t('Conditions-générales')}</Link>
            <Link to="/contact" className="hover:underline font-bold block">{t('Nous contacter')}</Link>
          </div>
          <div className="space-y-2">
            <Link to="/nos-reseaux" className="hover:underline font-bold block">{t('Nos réseaux sociaux')}</Link>
            <Link to="/partenaire" className="hover:underline font-bold block">{t('Partenaires')}</Link>
            <Link to="/rencontres-locales" className="hover:underline font-bold  block">{t('Rencontres-locales')}</Link>
            <Link to="/faq" className="hover:underline font-bold block">{t('FAQ')}</Link>
            <Link to="/annonces" className="hover:underline font-bold block">{t('Annonces')}</Link>
          </div>
          <div className="space-y-2">
            <Link to="/admin" className="hover:underline font-bold block">{t('Espace Admin')}</Link>
            <Link to="/dashboard" className="hover:underline font-bold block">{t('Tableau de bord')}</Link>
            <span className="block opacity-50">{t('footer.copyright')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;