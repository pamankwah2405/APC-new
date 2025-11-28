import React from 'react';
import { motion } from 'framer-motion';
import { servicesContent } from '../data/content';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
    const { title, services } = servicesContent;

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-brand-light-gray"
        >
            <div className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl font-extrabold text-brand-black mb-4">{title}</h1>
                    <div className="w-24 h-1 bg-brand-red mx-auto"></div>
                </motion.div>

                <motion.div initial="offscreen" whileInView="onscreen" viewport={{ once: true, amount: 0.2 }} className="grid md:grid-cols-2 gap-10">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} index={index} {...service} />
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Services;