'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Game } from '@/lib/types';
import GameItem3D from './GameItem3D';

interface GameCardProps {
    game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            whileHover={{ y: -10 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative bg-[#0f1923] border border-white/5 overflow-hidden flex flex-col h-full cursor-pointer"
        >
            <div className="relative aspect-[16/9] overflow-hidden">
                <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:blur-[2px] grayscale-[0.2] group-hover:grayscale-0"
                />

                {/* 3D Interactive Item */}
                <GameItem3D gameId={game.id} isHovered={isHovered} />

                {game.isNew && (
                    <div className="absolute top-4 left-4 bg-[#ff4655] text-white text-[10px] font-bold px-2 py-1 tracking-widest uppercase z-20">
                        New Arrival
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923] via-transparent to-transparent opacity-80 z-10"></div>
            </div>

            <div className="p-6 space-y-4 flex-grow flex flex-col relative z-20">
                <div className="flex justify-between items-start">
                    <div>
                        <span className="text-[10px] font-bold text-[#ff4655] tracking-widest uppercase">
              // {game.category}
                        </span>
                        <h3 className="text-2xl font-anton text-white mt-1 group-hover:text-[#ff4655] transition-colors">
                            {game.title}
                        </h3>
                    </div>
                    <span className="text-xl font-bold text-white">${game.price}</span>
                </div>

                <p className="text-sm text-white/60 line-clamp-2 flex-grow transition-opacity group-hover:opacity-100">
                    {game.description}
                </p>

                <button className="w-full py-3 border border-white/20 text-white font-bold text-xs tracking-widest group-hover:bg-[#ff4655] group-hover:border-[#ff4655] group-hover:text-white transition-all uppercase relative overflow-hidden">
                    <span className="relative z-10">Purchase Now</span>
                    <motion.div
                        className="absolute inset-0 bg-white/10"
                        initial={false}
                        animate={{ x: isHovered ? '100%' : '-100%' }}
                        transition={{ duration: 0.5 }}
                    />
                </button>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ff4655] scale-x-0 group-hover:scale-x-100 transition-transform origin-left z-30"></div>
        </motion.div>
    );
};

export default GameCard;
