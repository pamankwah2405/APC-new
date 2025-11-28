import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { servicesContent } from '../data/content';

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
        >
            <Hero />

            <section
                className="py-20 bg-brand-light-gray"
                style={{
                    backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                }}
            >
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }} className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-brand-black">Our Key Services</h2>
                        <p className="text-lg text-brand-deep-gray mt-2">Driving growth through specialized consultancy.</p>
                    </motion.div>
                    <motion.div initial="offscreen" whileInView="onscreen" viewport={{ once: true, amount: 0.3 }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {servicesContent.services.map((service, index) => (
                            <ServiceCard key={service.title} index={index} {...service} />
                        ))}
                    </motion.div>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;