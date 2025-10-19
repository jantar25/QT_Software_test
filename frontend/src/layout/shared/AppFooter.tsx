import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-200 py-4 px-6 text-center text-gray-500 text-xs mt-auto" data-testid="footer">
            <p>© {currentYear} QT Test. All rights reserved.</p>
        </footer>
    );
};

export default Footer;