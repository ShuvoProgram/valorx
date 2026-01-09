'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RankTierProps {
    name: string;
    tier: number;
    color: string;
    icon: React.ReactNode;
    delay?: number;
}

const RankTier: React.FC<RankTierProps> = ({ name, tier, color, icon, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
            className="relative group flex flex-col items-center"
        >
            {/* Rank Badge */}
            <div className="relative mb-3">
                {/* Glow Effect */}
                <motion.div
                    className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                    style={{ backgroundColor: color }}
                />

                {/* Badge Container */}
                <div
                    className="relative w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-300"
                    style={{
                        borderColor: color,
                        backgroundColor: `${color}15`
                    }}
                >
                    <div style={{ color }}>
                        {icon}
                    </div>
                </div>

                {/* Tier Number Badge */}
                <div
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full border-2 flex items-center justify-center font-bold text-xs"
                    style={{
                        borderColor: color,
                        backgroundColor: '#0f1923',
                        color: color
                    }}
                >
                    {tier}
                </div>
            </div>

            {/* Rank Name */}
            <div
                className="font-header text-lg tracking-wider uppercase transition-colors duration-300"
                style={{ color: 'white' }}
            >
                {name}
            </div>

            {/* Underline Animation */}
            <motion.div
                className="h-0.5 mt-2"
                style={{ backgroundColor: color }}
                initial={{ width: '0%' }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
};

export default RankTier;
