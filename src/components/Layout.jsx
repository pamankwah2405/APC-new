import React from 'react';
import Header from './Header';
import Footer from './Footer';
import ScrollToTopButton from './ScrollToTopButton';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow bg-brand-white">{children}</main>
            <Footer />
            <ScrollToTopButton />
        </div>
    );
};

export default Layout;