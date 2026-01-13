'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const features = [
    {
        title: "128-Tick Servers",
        desc: "Global server infrastructure ensures low ping."
    },
    {
        title: "Riot Vanguard",
        desc: "Proprietary anti-cheat technology."
    },
    {
        title: "Optimized Performance",
        desc: "High FPS on a wide range of hardware."
    }
];

const StatsSection: React.FC = () => {
    return (
        <section className="py-24 bg-[#ece8e1] text-[#0f1923] relative">
            <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="font-header text-[#ff4655] text-xl">COMPETITIVE INTEGRITY</span>
                    <h2 className="font-header text-6xl leading-[0.9] mb-8 mt-2">
                        BUILT FOR <br /> COMPETITION
                    </h2>
                    <ul className="space-y-6">
                        {features.map((item, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="flex gap-4 border-b border-black/10 pb-6"
                            >
                                <div className="mt-1 text-[#ff4655]">
                                    <Zap />
                                </div>
                                <div>
                                    <h4 className="font-header text-2xl mb-1">{item.title}</h4>
                                    <p className="text-gray-600 font-medium">{item.desc}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ul>
                </div>
                <div className="relative h-[600px] bg-black cut-corner">
                    <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-64 h-64 border border-[#ff4655] rounded-full flex items-center justify-center animate-spin-slow">
                            <div className="w-56 h-56 border border-white/20 rounded-full border-dashed" />
                        </div>
                        <div className="absolute text-white font-header text-9xl">V</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
