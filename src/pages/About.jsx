import React from 'react';
import { motion } from 'framer-motion';
import { aboutContent } from '../data/content';

const About = () => {
    const { title, story, mission, vision } = aboutContent;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3, duration: 0.5 }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.7, ease: "easeOut" }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-brand-white"
        >
            <div className="container mx-auto px-6 py-20">
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h1 className="text-5xl font-extrabold text-brand-black mb-4">{title}</h1>
                    <div className="w-24 h-1 bg-brand-red mx-auto"></div>
                </motion.div>

                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                    }}
                    className="mb-20 bg-brand-light-gray p-12 rounded-xl shadow-md"
                >
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-brand-red mb-4">{story.title}</h2>
                        <p className="text-lg text-brand-deep-gray leading-relaxed">{story.text}</p>
                    </div>
                </motion.section>

                <div className="grid md:grid-cols-2 gap-12 text-center">
                    <motion.div variants={itemVariants} className="bg-accent-navy text-brand-white p-8 rounded-xl shadow-lg">
                        <h2 className="text-3xl font-bold text-accent-gold mb-4">{mission.title}</h2>
                        <p className="text-brand-light-gray leading-relaxed">{mission.text}</p>
                    </motion.div>
                    <motion.div variants={itemVariants} className="bg-accent-gold text-brand-black p-8 rounded-xl shadow-lg">
                        <h2 className="text-3xl font-bold text-accent-navy mb-4">{vision.title}</h2>
                        <p className="leading-relaxed">{vision.text}</p>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default About;