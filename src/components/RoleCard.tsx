'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RoleCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    delay?: number;
}

const RoleCard: React.FC<RoleCardProps> = ({ title, description, icon, color, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            className="relative group p-6 bg-[#1b2733]/30 backdrop-blur-sm border border-white/10 overflow-hidden"
        >
            {/* Background Glow */}
            <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${color}, transparent)` }}
            />

            {/* Icon with Glow Effect */}
            <div className="relative mb-4 flex justify-center">
                <motion.div
                    className="relative"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                >
                    <div
                        className="absolute inset-0 blur-xl opacity-50"
                        style={{ backgroundColor: color }}
                    />
                    <div className="relative text-white">
                        {icon}
                    </div>
                </motion.div>
            </div>

            {/* Title */}
            <h3
                className="font-header text-2xl text-center mb-3 transition-colors duration-300"
                style={{ color: 'white' }}
            >
                {title}
            </h3>

            {/* Description */}
            <p className="text-center text-gray-400 group-hover:text-white transition-colors duration-300 text-sm leading-relaxed">
                {description}
            </p>

            {/* Bottom Border Accent */}
            <motion.div
                className="absolute bottom-0 left-0 h-1"
                style={{ backgroundColor: color }}
                initial={{ width: '0%' }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.4 }}
            />
        </motion.div>
    );
};

export default RoleCard;
