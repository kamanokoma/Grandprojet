import React from 'react';
import { useTranslation } from 'react-i18next';

// Un composant réutilisable pour les membres de l'équipe, pour garder le code propre.
const TeamMemberCard = ({ name, role, imageUrl, t }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden text-center transform hover:scale-105 transition-transform duration-300">
    <div className="bg-gray-200 h-48 w-full flex items-center justify-center">
      {/* En situation réelle, remplacez ceci par une balise <img> avec le bon `src` */}
      {/* <img src={imageUrl} alt={name} className="h-full w-full object-cover" /> */}
      <span className="text-gray-500">{t('about.team.image_placeholder', 'Image')}</span>
    </div>
    <div className="p-4">
      <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
      <p className="text-gray-600">{role}</p>
    </div>
  </div>
);

const Apropos = () => {
  const { t } = useTranslation();

  // Données pour l'équipe. À remplir avec les vraies informations.
  const teamMembers = [
    { name: "Koma KAMANO", role: t('about.team.role1', 'Fondateur & CEO'), imageUrl: "/path/to/image1.jpg" },
    { name: t('about.team.member2', 'Membre 2'), role: t('about.team.role2', 'Responsable des Opérations'), imageUrl: "/path/to/image2.jpg" },
    { name: t('about.team.member3', 'Membre 3'), role: t('about.team.role3', 'Spécialiste Marketing'), imageUrl: "/path/to/image3.jpg" },
    { name: t('about.team.member4', 'Membre 4'), role: t('about.team.role4', 'Guide Touristique Principal'), imageUrl: "/path/to/image4.jpg" },
  ];

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* En-tête de la page */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            {t('about.title', 'À Propos de Decouvre la Guinée')}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            {t('about.subtitle', 'Découvrez qui nous sommes, notre mission et les valeurs qui nous animent.')}
          </p>
        </header>

        {/* Section Notre Mission */}
        <section id="mission" className="mb-20 bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            {t('about.mission.title', 'Notre Mission')}
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed text-center max-w-3xl mx-auto">
            {t('about.mission.text', "Notre mission est de faire découvrir les trésors cachés de la Guinée au monde entier. Nous nous engageons à offrir des expériences de voyage authentiques, durables et inoubliables, en mettant en valeur la richesse culturelle, la beauté naturelle et l'hospitalité légendaire de notre pays.")}
          </p>
        </section>

        {/* Section Notre Équipe */}
        <section id="team" className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            {t('about.team.title', 'Notre Équipe')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={index} {...member} t={t} />
            ))}
          </div>
        </section>

        {/* Section Nos Valeurs */}
        <section id="values" className="mb-20 bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            {t('about.values.title', 'Nos Valeurs Fondamentales')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div>
              <h3 className="text-2xl font-semibold text-blue-600 mb-3">{t('about.values.value1_title', 'Authenticité')}</h3>
              <p className="text-gray-600">{t('about.values.value1_text', 'Nous croyons en des expériences vraies, loin du tourisme de masse, pour une immersion totale dans la culture guinéenne.')}</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-green-600 mb-3">{t('about.values.value2_title', 'Durabilité')}</h3>
              <p className="text-gray-600">{t('about.values.value2_text', "Nous nous engageons à protéger l'environnement et à soutenir les communautés locales pour un impact positif et durable.")}</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-yellow-600 mb-3">{t('about.values.value3_title', 'Passion')}</h3>
              <p className="text-gray-600">{t('about.values.value3_text', 'Notre amour pour la Guinée est le moteur de notre travail. Nous partageons cette passion avec chaque voyageur.')}</p>
            </div>
          </div>
        </section>

        {/* Section Notre Histoire */}
        <section id="history">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            {t('about.history.title', 'Notre Histoire')}
          </h2>
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              {t('about.history.p1', "Fondée en 2023 par un groupe d'amis passionnés par la Guinée, \"Decouvre la Guinée\" est née d'un désir simple : partager la beauté et la diversité de notre pays avec le reste du monde. Ayant grandi en explorant les montagnes du Fouta Djallon, les plages de l'île de Kassa et les marchés animés de Conakry, nous savions que la Guinée avait bien plus à offrir que ce que les guides de voyage traditionnels laissaient paraître.")}
              <br/><br/>
              {t('about.history.p2', "Nous avons commencé par organiser de petites excursions pour des amis et de la famille, puis le bouche-à-oreille a fait son œuvre. Aujourd'hui, nous sommes fiers de proposer une gamme complète de séjours et de circuits qui reflètent notre engagement pour un tourisme responsable et une découverte authentique. Chaque itinéraire est conçu avec soin pour vous faire vivre une aventure humaine et culturelle unique.")}
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Apropos;