import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <motion.header
            className="header-container"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <nav className="nav-container">
                <div className="logo-container">
                    <img src="/plantimg.png" alt="plant-logo" />
                    <h1>Smart Fertilization</h1>
                </div>
                
                <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
                    <NavLink to="/" className={({ isActive }) => 
                        isActive ? 'nav-link active' : 'nav-link'
                    }>
                        Home
                    </NavLink>
                    <NavLink to="/procedure" className={({ isActive }) => 
                        isActive ? 'nav-link active' : 'nav-link'
                    }>
                        Procedure
                    </NavLink>
                    <NavLink to="/about" className={({ isActive }) => 
                        isActive ? 'nav-link active' : 'nav-link'
                    }>
                        About
                    </NavLink>
                    <NavLink to="/blog" className={({ isActive }) => 
                        isActive ? 'nav-link active' : 'nav-link'
                    }>
                        Blog
                    </NavLink>
                    <NavLink to="/contact" className={({ isActive }) => 
                        isActive ? 'nav-link active' : 'nav-link'
                    }>
                        Contact
                    </NavLink>
                </div>

                <button
                    className="mobile-menu-button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <XMarkIcon className="mobile-menu-icon" /> : <Bars3Icon className="mobile-menu-icon" />}
                </button>
            </nav>
        </motion.header>
    );
}