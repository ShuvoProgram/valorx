'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';

interface WeaponCardProps {
    name: string;
    category: string;
    cost: number;
    damage: 'Low' | 'Medium' | 'High';
    icon: React.ReactNode;
    delay?: number;
}

const WeaponCard: React.FC<WeaponCardProps> = ({
    name,
    category,
    cost,
    damage,
    icon,
    delay = 0
}) => {
    const getDamageColor = () => {
        switch (damage) {
            case 'High': return '#ff4655';
            case 'Medium': return '#ffaa00';
            case 'Low': return '#00f0ff';
            default: return '#888';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="relative group bg-[#1b2733]/40 backdrop-blur-sm border border-white/10 p-5 overflow-hidden"
        >
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#ff4655]/0 to-[#ff4655]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                {/* Weapon Icon */}
                <div className="flex justify-center mb-4 text-gray-400 group-hover:text-white transition-colors duration-300">
                    {icon}
                </div>

                {/* Category */}
                <div className="text-xs text-[#ff4655] font-bold tracking-widest uppercase mb-2 text-center">
                    {category}
                </div>

                {/* Name */}
                <h4 className="font-header text-xl text-white text-center mb-3">
                    {name}
                </h4>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs">
                    {/* Cost */}
                    <div className="flex items-center gap-1 text-white font-bold">
                        <DollarSign size={14} className="text-[#00f0ff]" />
                        <span>{cost}</span>
                    </div>

                    {/* Damage Indicator */}
                    <div className="flex items-center gap-1">
                        <span className="text-gray-500 uppercase text-[10px]">DMG:</span>
                        <div className="flex gap-1">
                            {[1, 2, 3].map((level) => (
                                <div
                                    key={level}
                                    className="w-1.5 h-3 transition-colors duration-300"
                                    style={{
                                        backgroundColor: level <= (damage === 'High' ? 3 : damage === 'Medium' ? 2 : 1)
                                            ? getDamageColor()
                                            : '#333'
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Border Accent */}
            <motion.div
                className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff4655] to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
};

export default WeaponCard;
