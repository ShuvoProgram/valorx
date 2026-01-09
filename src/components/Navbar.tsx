'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Search, Play } from 'lucide-react';
import TacticalButton from './TacticalButton';

const Navbar: React.FC = () => (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4">
            <div className="bg-[#ff4655] p-2">
                <Target color="white" size={24} />
            </div>
            <span className="font-header text-2xl tracking-widest text-white">
                VALOR<span className="text-[#ff4655]">X</span>
            </span>
        </div>
        <div className="pointer-events-auto hidden md:flex items-center gap-8 bg-[#0f1923]/80 backdrop-blur-md px-8 py-3 cut-corner-top-right border-b border-white/10">
            {['Game Info', 'Media', 'News', 'Leaderboards', 'Support'].map((item, index) => {
                const getHref = (itemName: string) => {
                    if (itemName === 'Game Info') return '/game-info';
                    if (itemName === 'Media') return '/media';
                    if (itemName === 'News') return '/news';
                    if (itemName === 'Leaderboards') return '/leaderboards';
                    if (itemName === 'Support') return '/support';
                    return '#';
                };

                return (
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
                );
            })}
        </div>
        <div className="pointer-events-auto flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#1b2733] flex items-center justify-center border border-white/20 hover:border-[#ff4655] transition-colors cursor-pointer">
                <Search size={18} color="white" />
            </div>
            <TacticalButton primary onClick={() => { }}>
                Play Now
            </TacticalButton>
        </div>
    </nav>
);

export default Navbar;
