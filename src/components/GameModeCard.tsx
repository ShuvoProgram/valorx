'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GameModeCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    players: string;
    rounds?: string;
    objective: string;
    delay?: number;
}

const GameModeCard: React.FC<GameModeCardProps> = ({
    icon,
    title,
    description,
    players,
    rounds,
    objective,
    delay = 0
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className="relative group cursor-pointer overflow-hidden bg-[#1b2733]/50 backdrop-blur-sm border border-white/10 p-6"
        >
            {/* Red Gradient Overlay on Hover */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#ff4655] to-[#ff6b78] origin-left"
                variants={{
                    initial: { scaleX: 0 },
                    hover: { scaleX: 1 }
                }}
                initial="initial"
                transition={{ duration: 0.4, ease: "circOut" }}
            />

            <div className="relative z-10">
                {/* Icon */}
                <div className="mb-4 text-[#ff4655] group-hover:text-white transition-colors duration-300">
                    {icon}
                </div>

                {/* Title */}
                <h3 className="font-header text-3xl mb-3 text-white">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 group-hover:text-white/90 transition-colors duration-300 mb-4 text-sm leading-relaxed">
                    {description}
                </p>

                {/* Details */}
                <div className="space-y-2 text-xs font-bold tracking-wider">
                    <div className="flex items-center gap-2">
                        <span className="text-gray-500 group-hover:text-white/70 transition-colors uppercase">Players:</span>
                        <span className="text-white">{players}</span>
                    </div>
                    {rounds && (
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500 group-hover:text-white/70 transition-colors uppercase">Rounds:</span>
                            <span className="text-white">{rounds}</span>
                        </div>
                    )}
                    <div className="flex items-center gap-2">
                        <span className="text-gray-500 group-hover:text-white/70 transition-colors uppercase">Objective:</span>
                        <span className="text-white">{objective}</span>
                    </div>
                </div>
            </div>

            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#ff4655] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
    );
};

export default GameModeCard;
