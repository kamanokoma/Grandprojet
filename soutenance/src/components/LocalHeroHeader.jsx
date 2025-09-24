import { useTranslation } from 'react-i18next';

export default function LocalHeroHeader() {
  const { t } = useTranslation();
  return (
    <section className="relative bg-cover bg-center h-[300px] text-white text-center page-background">
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative z-10 flex flex-col justify-center items-start h-full px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center mx-auto">
          {t('localHero.title')}
        </h1>
        <p className="text-lg md:text-xl mb-6 max-w-xl text-center mx-auto">
          {t('localHero.subtitle')}
        </p>
        <a
          href="#rencontres"
          className="bg-white text-blue-700 font-semibold px-6 py-3 rounded hover:bg-blue-100 transition duration-300 text-center mx-auto"
        >
          {t('localHero.button')}
        </a>
      </div>
    </section>
  );
}
