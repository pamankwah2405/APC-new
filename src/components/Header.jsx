import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/content';
import Button from './Button';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.07, delayChildren: 0.1, ease: 'easeOut' } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: 'easeIn' } }
    };

    const linkVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
    };

    return (
        <header className="bg-brand-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold text-brand-red">
                    <NavLink to="/">APCGH</NavLink>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.title}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-brand-deep-gray hover:text-brand-red transition-colors duration-300 ${isActive ? 'font-bold text-brand-red' : ''}`
                            }
                        >
                            {link.title}
                        </NavLink>
                    ))}
                </div>
                <div className="hidden md:block">
                    <Button as={NavLink} to="/contact" className="text-sm">
                        Contact Us
                    </Button>
                </div>
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-brand-black focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    </button>
                </div>
            </nav>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="md:hidden bg-brand-white pb-4"
                    >
                        {navLinks.map((link) => (
                            <motion.div variants={linkVariants} key={link.title}>
                                <NavLink to={link.path} onClick={() => setIsOpen(false)} className="block text-center py-2 px-4 text-sm text-brand-deep-gray hover:bg-brand-light-gray">
                                    {link.title}
                                </NavLink>
                            </motion.div>
                        ))}
                        <motion.div variants={linkVariants} className="mt-4 text-center">
                           <Button as={NavLink} to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;