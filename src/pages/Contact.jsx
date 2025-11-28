import React from 'react';
import { motion } from 'framer-motion';
import { contactContent } from '../data/content';
import Button from '../components/Button';

const Contact = () => {
    const { title, address, phone, email, form } = contactContent;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.3, duration: 0.5 } },
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, you would handle form submission here.
        alert("Thank you for your message!");
        e.target.reset();
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
                backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
            }}
            className="bg-brand-light-gray"
        >
            <div className="container mx-auto px-6 py-20">
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h1 className="text-5xl font-extrabold text-brand-black mb-4">{title}</h1>
                    <p className="text-lg text-brand-deep-gray">We'd love to hear from you. Reach out to us through any of the channels below.</p>
                    <div className="w-24 h-1 bg-brand-red mx-auto mt-4"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <motion.div variants={itemVariants} className="bg-brand-white p-10 rounded-xl shadow-lg">
                        <h2 className="text-3xl font-bold text-brand-red mb-6">Get In Touch</h2>
                        <div className="space-y-6 text-brand-deep-gray">
                            <div className="flex items-start">
                                <p className="ml-4">
                                    <strong className="block text-lg text-brand-black">Address</strong>
                                    {address}
                                </p>
                            </div>
                            <div className="flex items-start">
                                <p className="ml-4">
                                    <strong className="block text-lg text-brand-black">Phone</strong>
                                    {phone}
                                </p>
                            </div>
                            <div className="flex items-start">
                                <p className="ml-4">
                                    <strong className="block text-lg text-brand-black">Email</strong>
                                    <a href={`mailto:${email}`} className="hover:text-brand-red transition-colors">{email}</a>
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="bg-brand-white p-10 rounded-xl shadow-lg">
                        <h2 className="text-3xl font-bold text-brand-red mb-6">Send Us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="sr-only">{form.name}</label>
                                <input type="text" name="name" id="name" placeholder={form.name} required className="w-full px-4 py-3 rounded-lg bg-brand-light-gray border-transparent focus:border-brand-red focus:ring-brand-red transition" />
                            </div>
                            <div>
                                <label htmlFor="email" className="sr-only">{form.email}</label>
                                <input type="email" name="email" id="email" placeholder={form.email} required className="w-full px-4 py-3 rounded-lg bg-brand-light-gray border-transparent focus:border-brand-red focus:ring-brand-red transition" />
                            </div>
                            <div>
                                <label htmlFor="message" className="sr-only">{form.message}</label>
                                <textarea name="message" id="message" rows="5" placeholder={form.message} required className="w-full px-4 py-3 rounded-lg bg-brand-light-gray border-transparent focus:border-brand-red focus:ring-brand-red transition"></textarea>
                            </div>
                            <Button type="submit" className="w-full">{form.buttonText}</Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;