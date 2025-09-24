import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const interviews = [
  {
    name: 'Fatoumata Camara',
    quote: '“Chaque tissu que je crée raconte une histoire de ma village.”',
    image: '/images/fatoumata.jpg',
  },
  {
    name: 'Ibrahima Soumah',
    quote: '“Je guide les visiteurs comme je guiderais mes propres enfants.”',
    image: '/images/ibrahima.jpg',
  },
];

const InterviewSection = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 px-6 md:px-20 page-background">
      <h2 className="text-3xl font-bold text-center mb-10">{t('interview.title')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {interviews.map((interview, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
          >
            <img src={interview.image} alt={interview.name} className="w-32 h-32 rounded-full object-cover mb-4" />
            <h3 className="text-xl font-semibold">{interview.name}</h3>
            <p className="italic text-gray-700 mt-2">{interview.quote}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default InterviewSection;
