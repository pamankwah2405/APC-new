import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { heroContent } from '../data/content';
import Button from './Button';

const Hero = () => {
    const { title, subtitle, buttonText } = heroContent;
    const { scrollYProgress } = useScroll();

    // Create a parallax effect by moving the content down as the user scrolls.
    const y = useTransform(scrollYProgress, [0, 0.2], [0, 50]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: [0.6, 0.01, -0.05, 0.95] },
        },
    };

    return (
        <div className="bg-gradient-to-br from-accent-navy via-brand-black to-brand-deep-gray text-brand-white relative overflow-hidden">
            <div className="container mx-auto px-6 py-24 md:py-32 text-center">
                <motion.div
                    style={{ y, opacity }}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center"
                >
                    <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
                        {title}
                    </motion.h1>
                    <motion.p variants={itemVariants} className="text-lg md:text-xl text-brand-light-gray max-w-3xl mx-auto mb-8">
                        {subtitle}
                    </motion.p>
                    <motion.div variants={itemVariants}>
                        <Button as={NavLink} to="/about">{buttonText}</Button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;