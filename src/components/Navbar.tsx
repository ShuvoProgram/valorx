'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Play, Search, Target, X } from 'lucide-react';
import TacticalButton from './TacticalButton';

const Navbar: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const navItems = ['Game Info', 'Media', 'News', 'Leaderboards', 'Support'];

    const getHref = (itemName: string) => {
        if (itemName === 'Game Info') return '/game-info';
        if (itemName === 'Media') return '/media';
        if (itemName === 'News') return '/news';
        if (itemName === 'Leaderboards') return '/leaderboards';
        if (itemName === 'Support') return '/support';
        return '#';
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-4 md:py-6 flex justify-between items-center pointer-events-none bg-[#0f1923]/90 backdrop-blur-md md:bg-transparent md:backdrop-blur-none">
            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="absolute top-full left-0 w-full h-[calc(100vh-100%)] bg-[#0f1923] z-40 pointer-events-auto flex flex-col items-center justify-start pt-8 gap-8 md:hidden overflow-y-auto"
                    >
                        {navItems.map((item, index) => (
                            <Link
                                key={item}
                                href={getHref(item)}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-3xl font-header text-white uppercase tracking-widest hover:text-[#ff4655] transition-colors"
                            >
                                {item}
                            </Link>
                        ))}
                        <div className="mt-4">
                            <TacticalButton primary onClick={() => { setIsMobileMenuOpen(false); }}>
                                PLAY NOW
                            </TacticalButton>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Link href="/" className="pointer-events-auto flex items-center gap-4 relative z-50">
                <div className="bg-[#ff4655] p-2">
                    <Target color="white" size={24} />
                </div>
                <span className="font-header text-xl md:text-2xl tracking-widest text-white">
                    VALOR<span className="text-[#ff4655]">X</span>
                </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="pointer-events-auto hidden md:flex items-center gap-8 bg-[#0f1923]/80 backdrop-blur-md px-8 py-3 cut-corner-top-right border-b border-white/10">
                {navItems.map((item, index) => (
                    <motion.a
                        key={item}
                        href={getHref(item)}
                        className="relative uppercase text-sm font-bold tracking-widest text-gray-400 group cursor-pointer overflow-hidden"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className="relative z-10 transition-colors duration-300  group-hover:text-[#ff4655]">
                            {item}
                        </span>

                        {/* Animated Underline */}
                        <motion.span
                            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#ff4655] to-[#ff6b78]"
                            initial={{ width: '0%' }}
                            whileHover={{ width: '100%' }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        />

                        {/* Glow Effect on Hover */}
                        <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-[#ff4655]/0 via-[#ff4655]/10 to-[#ff4655]/0 blur-xl"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.a>
                ))}
            </div>
            <div className="pointer-events-auto flex items-center gap-4 relative z-50">
                <div
                    className="relative w-12 h-10 flex items-center justify-center bg-[#ff4655] border border-white/20 hover:bg-[#1b2733] hover:border-[#ff4655] transition-all duration-300 cursor-pointer block md:hidden group overflow-hidden z-[60]"
                    onClick={toggleMenu}
                    style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)' }}
                >
                    <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                        {isMobileMenuOpen ?
                            <X size={20} className="text-white" /> :
                            <Menu size={20} className="text-white" />
                        }
                    </div>
                </div>
                <div className="hidden md:block">
                    <TacticalButton primary onClick={() => { }}>
                        PLAY NOW
                    </TacticalButton>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
