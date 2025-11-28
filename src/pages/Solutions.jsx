import React from 'react';
import { motion } from 'framer-motion';
import { solutionsContent } from '../data/content';
import ServiceCard from '../components/ServiceCard';

const Solutions = () => {
    const { title, solutions } = solutionsContent;

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-brand-white"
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
                    {solutions.map((solution, index) => (
                        <ServiceCard key={solution.title} index={index} {...solution} />
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Solutions;