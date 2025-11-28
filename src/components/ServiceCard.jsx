import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ title, description, index }) => {
    const cardVariants = {
        offscreen: { y: 50, opacity: 0 },
        onscreen: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100, damping: 15, delay: index * 0.1 }
        }
    };

    return (
        <motion.div
            variants={cardVariants}
            className="bg-brand-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
        >
            <h3 className="text-2xl font-bold text-brand-red mb-3">{title}</h3>
            <p className="text-brand-deep-gray">{description}</p>
        </motion.div>
    );
};

export default ServiceCard;