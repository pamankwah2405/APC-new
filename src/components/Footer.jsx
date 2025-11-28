import React from 'react';
import { Link } from 'react-router-dom';
import { footerContent } from '../data/content';
import { motion } from 'framer-motion';

const Footer = () => {
    const { companyName, description, socials, links, copyright } = footerContent;

    return (
        <footer className="bg-accent-navy text-brand-light-gray">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-bold text-brand-red">{companyName}</h3>
                        <p className="mt-2 text-sm">{description}</p>
                        <div className="flex mt-4 space-x-4">
                            {socials.map(social => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-brand-red transition-colors"
                                    whileHover={{ y: -3, scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}>
                                    {social.name}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold tracking-wide">Quick Links</h4>
                        <ul className="mt-4 space-y-2">
                            {links.map(link => (
                                <li key={link.title}>
                                    <Link to={link.path} className="hover:text-brand-red transition-colors text-sm">{link.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-brand-deep-gray/50 pt-8 text-center text-sm">
                    <p>{copyright}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;