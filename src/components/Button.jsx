import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, to, as: Component = 'button', className = '', ...props }) => {
    const motionProps = {
        whileHover: { scale: 1.05, transition: { duration: 0.2, ease: 'easeOut' } },
        whileTap: { scale: 0.95 },
    };

    return (
        <motion.div {...motionProps} className="inline-block">
            <Component
                to={to}
                onClick={onClick}
                className={`bg-brand-red text-brand-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-opacity-50 ${className}`}
                {...props}
            >
                {children}
            </Component>
        </motion.div>
    );
};

export default Button;