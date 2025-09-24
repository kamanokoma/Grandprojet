import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const CallToActionBanner = ({ title, buttonText, link }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-indigo-600 text-white py-12 px-6 md:px-20 text-center rounded-lg mt-16"
    >
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <Link
        to={link}
        className="inline-block bg-white text-indigo-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-transform transform hover:scale-105"
      >
        {buttonText}
      </Link>
    </motion.section>
  );
};

/**
 * PropTypes for the CallToActionBanner component.
 * This ensures that the component receives the correct data types for its props.
 */
CallToActionBanner.propTypes = {
  title: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default CallToActionBanner;