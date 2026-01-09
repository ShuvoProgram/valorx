'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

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
    isTopThree = false
}) => {
    const getRankColor = () => {
        if (rank === 1) return 'text-yellow-400';
        if (rank === 2) return 'text-gray-300';
        if (rank === 3) return 'text-orange-400';
        return 'text-gray-500';
    };

    const getTrendIcon = () => {
        if (rankChange > 0) return <TrendingUp size={14} className="text-green-500" />;
        if (rankChange < 0) return <TrendingDown size={14} className="text-red-500" />;
        return <Minus size={14} className="text-gray-500" />;
    };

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
