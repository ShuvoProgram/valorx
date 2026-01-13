'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Crown } from 'lucide-react';

interface LeaderboardRowProps {
    rank: number;
    playerName: string;
    rankTier: string;
    rating: number;
    wins: number;
    losses: number;
    region: string;
    rankChange?: number; // positive = up, negative = down, 0 = same
    delay?: number;
    isTopThree?: boolean;
    isGlobal?: boolean;
}

const LeaderboardRow: React.FC<LeaderboardRowProps> = ({
    rank,
    playerName,
    rankTier,
    rating,
    wins,
    losses,
    region,
    rankChange = 0,
    delay = 0,
    isTopThree = false,
    isGlobal = false
}) => {
    const getRankColor = () => {
        if (rank === 1) return 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]';
        if (rank === 2) return 'text-gray-300 drop-shadow-[0_0_8px_rgba(209,213,219,0.5)]';
        if (rank === 3) return 'text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]';
        return 'text-gray-500';
    };

    const getRankBorderColor = () => {
        if (rank === 1) return 'bg-yellow-400';
        if (rank === 2) return 'bg-gray-300';
        if (rank === 3) return 'bg-orange-400';
        return 'bg-gray-600';
    };

    const getTrendIcon = () => {
        if (rankChange > 0) return <TrendingUp size={14} className="text-green-500" />;
        if (rankChange < 0) return <TrendingDown size={14} className="text-red-500" />;
        return <Minus size={14} className="text-gray-500" />;
    };

    // GAMIFIED UI (Global Leaderboard)
    if (isGlobal) {
        return (
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay, duration: 0.3 }}
                className={`relative flex items-center p-4 border border-white/5 overflow-hidden group transition-all duration-300 hover:scale-[1.01] hover:border-[#ff4655]/50 hover:shadow-[0_0_20px_rgba(255,70,85,0.1)] ${isTopThree ? 'bg-gradient-to-r from-white/5 to-transparent' : 'bg-[#1b2733]/40'
                    }`}
                // Clip path for sci-fi corner (bottom-right)
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 98% 100%, 0 100%)' }}
            >
                {/* Accent Bar Left */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${getRankBorderColor()} shadow-[0_0_10px_currentColor]`} />

                {/* Background Grid Pattern (Subtle) */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-repeat" style={{ backgroundImage: 'linear-gradient(45deg, #fff 1px, transparent 1px)', backgroundSize: '10px 10px' }} />

                {/* Floating Rank - Large Background Number */}
                <div className="absolute right-10 top-1/2 -translate-y-1/2 text-[100px] font-bold text-white/[0.02] font-header pointer-events-none select-none">
                    {rank}
                </div>

                {/* Top 3 Crown Icon */}
                {rank === 1 && (
                    <div className="absolute top-2 right-2 text-yellow-400/20">
                        <Crown size={24} />
                    </div>
                )}

                {/* Rank Column */}
                <div className="w-24 flex items-center gap-3 relative z-10">
                    <span className={`font-header text-3xl italic ${getRankColor()}`}>
                        #{rank}
                    </span>
                    {getTrendIcon()}
                </div>

                {/* Player Column */}
                <div className="flex-1 flex items-center gap-4 relative z-10">

                    {/* Optional: Avatar Placeholder could go here */}
                    <div className="flex flex-col">
                        <span className="font-header text-xl text-white group-hover:text-[#ff4655] transition-colors tracking-wide">
                            {playerName.toUpperCase()}
                        </span>
                        {rank === 1 && <span className="text-[10px] text-yellow-400 tracking-widest uppercase font-bold">World #1</span>}
                    </div>
                </div>

                {/* Tier Column */}
                <div className="w-32 hidden md:block relative z-10">
                    <span className={`text-sm font-bold uppercase tracking-wider py-1 px-3 rounded-full bg-black/30 border border-white/10 ${rankTier === 'Radiant' ? 'text-yellow-400 border-yellow-400/20 shadow-[0_0_10px_rgba(250,204,21,0.1)]' :
                            rankTier === 'Immortal' ? 'text-red-400 border-red-400/20' :
                                'text-purple-400 border-purple-400/20'
                        }`}>
                        {rankTier}
                    </span>
                </div>

                {/* Rating Column */}
                <div className="w-32 hidden md:block relative z-10">
                    <div className="flex flex-col">
                        <span className="font-mono text-lg text-white font-bold">{rating}</span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Rank Rating</span>
                    </div>
                </div>

                {/* W/L Column */}
                <div className="w-32 text-center hidden md:block relative z-10">
                    <div className="flex flex-col items-center">
                        <div className="flex items-center gap-2 text-sm font-mono">
                            <span className="text-green-400">{wins}W</span>
                            <span className="text-gray-600">/</span>
                            <span className="text-red-400">{losses}L</span>
                        </div>
                        <div className="w-full h-1 bg-gray-700 mt-1 rounded-full overflow-hidden max-w-[80px]">
                            <div className="h-full bg-green-500" style={{ width: `${(wins / (wins + losses)) * 100}%` }} />
                        </div>
                    </div>
                </div>

                {/* Region Column */}
                <div className="w-24 text-right hidden md:block relative z-10">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider border border-white/10 px-2 py-1 rounded bg-[#0f1923]">
                        {region}
                    </span>
                </div>
            </motion.div>
        );
    }

    // STANDARD TABLE ROW (Regional Leaderboard)
    return (
        <motion.tr
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.3 }}
            className={`border-b border-white/10 hover:bg-[#ff4655]/10 transition-colors group ${isTopThree ? 'bg-[#ff4655]/5' : rank % 2 === 0 ? 'bg-[#1b2733]/30' : 'bg-transparent'
                }`}
        >
            {/* Rank */}
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <span className={`font-header text-2xl ${getRankColor()} min-w-[3ch]`}>
                        #{rank}
                    </span>
                    {getTrendIcon()}
                </div>
            </td>

            {/* Player Name */}
            <td className="px-6 py-4">
                <span className="font-bold text-white group-hover:text-[#ff4655] transition-colors">
                    {playerName}
                </span>
            </td>

            {/* Rank Tier */}
            <td className="px-6 py-4">
                <span className={`text-sm font-bold uppercase ${rankTier === 'Radiant' ? 'text-yellow-400' :
                    rankTier === 'Immortal' ? 'text-red-400' :
                        'text-purple-400'
                    }`}>
                    {rankTier}
                </span>
            </td>

            {/* Rating */}
            <td className="px-6 py-4">
                <span className="font-mono text-[#ff4655] font-bold">{rating} RR</span>
            </td>

            {/* W/L */}
            <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-400 font-bold">{wins}W</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-red-400 font-bold">{losses}L</span>
                </div>
            </td>

            {/* Region */}
            <td className="px-6 py-4">
                <span className="text-xs text-gray-400 uppercase tracking-wider">{region}</span>
            </td>
        </motion.tr>
    );
};

export default LeaderboardRow;
