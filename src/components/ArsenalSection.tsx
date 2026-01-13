'use client';

import React from 'react';
import { motion } from 'framer-motion';

const weapons = [
    {
        name: "VANDAL",
        type: "Rifle",
        dmg: 90,
        fireRate: 60,
        img: "/assets/img/Vandal.jpeg"
    },
    {
        name: "PHANTOM",
        type: "Rifle",
        dmg: 85,
        fireRate: 80,
        img: "/assets/img/Phantom.jpeg"
    },
    {
        name: "OPERATOR",
        type: "Sniper",
        dmg: 100,
        fireRate: 20,
        img: "/assets/img/Operator.jpeg"
    },
    {
        name: "SHERIFF",
        type: "Sidearm",
        dmg: 75,
        fireRate: 40,
        img: "/assets/img/Sheriff.jpeg"
    }
];

const ArsenalSection: React.FC = () => {
    return (
        <section className="py-24 bg-[#111] relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center gap-4 mb-12">
                    <div className="w-2 h-12 bg-[#ff4655]" />
                    <div>
                        <h2 className="text-5xl font-header text-white leading-none">THE ARMORY</h2>
                        <p className="text-gray-400 font-mono text-sm tracking-widest">CHOOSE YOUR LOADOUT</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {weapons.map((w, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-[#1b2733] border border-white/10 p-6 relative group overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-50 font-header text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent">
                                0{i + 1}
                            </div>
                            <div className="h-40 flex items-center justify-center mb-6 relative z-10">
                                <img
                                    src={w.img}
                                    alt={w.name}
                                    className="max-h-full max-w-full drop-shadow-2xl group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <h3 className="text-3xl font-header text-white">{w.name}</h3>
                                    <span className="text-xs text-[#ff4655] font-bold uppercase border border-[#ff4655] px-1">
                                        {w.type}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
                                        <span className="w-12">Damage</span>
                                        <div className="flex-1 h-1 bg-black/50">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${w.dmg}%` }}
                                                transition={{ delay: 0.2, duration: 1 }}
                                                className="h-full bg-white"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
                                        <span className="w-12">Fire Rate</span>
                                        <div className="flex-1 h-1 bg-black/50">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${w.fireRate}%` }}
                                                transition={{ delay: 0.4, duration: 1 }}
                                                className="h-full bg-[#ff4655]"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute inset-0 border-2 border-[#ff4655] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ArsenalSection;
