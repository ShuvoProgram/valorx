'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, Trophy, Globe, Users } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';
import LeaderboardRow from '@/components/LeaderboardRow';
import AgentSpecialistCard from '@/components/AgentSpecialistCard';

export default function LeaderboardsPage() {
    const [selectedRegion, setSelectedRegion] = useState('North America');

    const regions = ['North America', 'Europe', 'Asia Pacific', 'South America'];

    // Mock data for global rankings
    const globalPlayers = [
        { rank: 1, name: 'TenZ', tier: 'Radiant', rating: 751, wins: 342, losses: 128, region: 'NA', change: 0 },
        { rank: 2, name: 'yay', tier: 'Radiant', rating: 728, wins: 318, losses: 142, region: 'NA', change: 1 },
        { rank: 3, name: 'Aspas', tier: 'Radiant', rating: 715, wins: 295, losses: 135, region: 'SA', change: -1 },
        { rank: 4, name: 'Chronicle', tier: 'Radiant', rating: 698, wins: 287, losses: 141, region: 'EU', change: 2 },
        { rank: 5, name: 'Less', tier: 'Radiant', rating: 692, wins: 276, losses: 138, region: 'SA', change: 0 },
        { rank: 6, name: 'Demon1', tier: 'Immortal', rating: 685, wins: 264, losses: 145, region: 'NA', change: 3 },
        { rank: 7, name: 'f0rsakeN', tier: 'Immortal', rating: 679, wins: 258, losses: 149, region: 'APAC', change: -2 },
        { rank: 8, name: 'Leo', tier: 'Immortal', rating: 672, wins: 251, losses: 152, region: 'EU', change: 1 },
        { rank: 9, name: 'Alfajer', tier: 'Immortal', rating: 665, wins: 245, losses: 156, region: 'EU', change: 0 },
        { rank: 10, name: 'Jinggg', tier: 'Immortal', rating: 658, wins: 239, losses: 161, region: 'APAC', change: -1 },
    ];

    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                {/* Section 1: Global Rankings */}
                <section className="relative min-h-screen flex items-center px-4 md:px-24 pt-20 overflow-hidden">
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0f1923] via-[#1b2733] to-[#0f1923] opacity-50" />

                    <div className="relative z-10 max-w-7xl mx-auto w-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[2px] w-12 bg-[#ff4655]" />
                            <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                // COMPETITIVE RANKINGS
                            </span>
                        </div>

                        <AnimatedText
                            text="TOP COMPETITORS"
                            className="font-header text-4xl md:text-8xl leading-[0.85] text-white mb-8"
                        />

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-xl text-gray-400 max-w-3xl mb-12 leading-relaxed"
                        >
                            Track the best players worldwide and see where you stand among the elite.
                        </motion.p>

                        {/* Global Rankings Header */}
                        <div className="mb-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="flex items-center gap-4"
                            >
                                <Trophy className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-4xl text-white">GLOBAL TOP 10</h2>
                            </motion.div>
                        </div>

                        {/* Global Leaderboard - Gamified UI */}
                        <div className="flex flex-col gap-4 mb-16">
                            {/* Header Row */}
                            <div className="flex items-center text-xs font-bold tracking-wider uppercase text-gray-400 px-6 mb-2">
                                <div className="w-24">Rank</div>
                                <div className="flex-1">Player</div>
                                <div className="w-32 hidden md:block">Tier</div>
                                <div className="w-32 hidden md:block">Rating</div>
                                <div className="w-32 text-center hidden md:block">W/L</div>
                                <div className="w-24 text-right hidden md:block">Region</div>
                            </div>

                            {/* Rows */}
                            <div className="flex flex-col gap-3">
                                {globalPlayers.map((player, index) => (
                                    <LeaderboardRow
                                        key={player.rank}
                                        rank={player.rank}
                                        playerName={player.name}
                                        rankTier={player.tier}
                                        rating={player.rating}
                                        wins={player.wins}
                                        losses={player.losses}
                                        region={player.region}
                                        rankChange={player.change}
                                        delay={index * 0.05}
                                        isTopThree={player.rank <= 3}
                                        isGlobal={true} // Add this prop to toggle specific styles
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Regional Leaderboards */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-4"
                            >
                                <Globe className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-5xl md:text-6xl text-white">REGIONAL RANKINGS</h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-3xl"
                            >
                                View top players by region and compete for regional supremacy.
                            </motion.p>
                        </div>

                        {/* Region Tabs - Gamified */}
                        <div className="flex flex-wrap gap-2 mb-8">
                            {regions.map((region) => {
                                const isActive = selectedRegion === region;
                                return (
                                    <button
                                        key={region}
                                        onClick={() => setSelectedRegion(region)}
                                        className="relative group px-8 py-3 min-w-[120px] outline-none"
                                    >
                                        {/* Background Shape (Skewed) */}
                                        <div
                                            className={`absolute inset-0 transform -skew-x-12 border transition-all duration-300 ease-out ${isActive
                                                ? 'bg-[#ff4655] border-[#ff4655] shadow-[0_0_20px_rgba(255,70,85,0.4)]'
                                                : 'bg-[#1b2733]/40 border-white/10 group-hover:border-white/30 group-hover:bg-[#1b2733]/60'
                                                }`}
                                        />

                                        {/* Tech Deco Lines (Corner accents) */}
                                        {isActive && (
                                            <>
                                                <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-white/30 transform -skew-x-12" />
                                                <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-white/30 transform -skew-x-12" />
                                            </>
                                        )}

                                        {/* Text Content */}
                                        <div className="relative z-10 flex items-center justify-center gap-2">
                                            <span className={`font-header font-bold text-sm tracking-widest uppercase transition-colors duration-200 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                                                }`}>
                                                {region}
                                            </span>
                                            {/* Active Dot */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="active-dot"
                                                    className="w-1.5 h-1.5 bg-white rotate-45"
                                                />
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Regional Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b-2 border-[#ff4655]">
                                        <th className="px-6 py-4 text-left text-xs font-bold tracking-wider uppercase text-gray-400">
                                            Rank
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-bold tracking-wider uppercase text-gray-400">
                                            Player
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-bold tracking-wider uppercase text-gray-400">
                                            Tier
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-bold tracking-wider uppercase text-gray-400">
                                            Rating
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-bold tracking-wider uppercase text-gray-400">
                                            W/L
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {globalPlayers.slice(0, 5).map((player, index) => (
                                        <LeaderboardRow
                                            key={player.rank}
                                            rank={index + 1}
                                            playerName={`${selectedRegion.slice(0, 2)}_${player.name}`}
                                            rankTier={player.tier}
                                            rating={player.rating - index * 10}
                                            wins={player.wins}
                                            losses={player.losses}
                                            region={selectedRegion.split(' ').map(w => w[0]).join('')}
                                            rankChange={player.change}
                                            delay={index * 0.05}
                                            isTopThree={index < 3}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Section 3: Agent Specialists */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#1b2733] to-[#0f1923]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center justify-center gap-4 mb-4"
                            >
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                                <Users className="text-[#ff4655]" size={32} />
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                AGENT SPECIALISTS
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                Masters of their craft - the top players for each agent.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <AgentSpecialistCard
                                agentName="Jett"
                                role="Duelist"
                                topPlayers={[
                                    { name: 'TenZ', matches: 487, winRate: 68, kda: '1.42' },
                                    { name: 'yay', matches: 412, winRate: 65, kda: '1.38' },
                                    { name: 'cNed', matches: 395, winRate: 63, kda: '1.35' }
                                ]}
                                delay={0}
                            />
                            <AgentSpecialistCard
                                agentName="Omen"
                                role="Controller"
                                topPlayers={[
                                    { name: 'Marved', matches: 521, winRate: 71, kda: '1.28' },
                                    { name: 'MaKo', matches: 498, winRate: 69, kda: '1.25' },
                                    { name: 'Pancada', matches: 476, winRate: 67, kda: '1.22' }
                                ]}
                                delay={0.1}
                            />
                            <AgentSpecialistCard
                                agentName="Killjoy"
                                role="Sentinel"
                                topPlayers={[
                                    { name: 'Alfajer', matches: 445, winRate: 70, kda: '1.31' },
                                    { name: 'Less', matches: 432, winRate: 68, kda: '1.29' },
                                    { name: 'nAts', matches: 418, winRate: 66, kda: '1.26' }
                                ]}
                                delay={0.2}
                            />
                            <AgentSpecialistCard
                                agentName="Sova"
                                role="Initiator"
                                topPlayers={[
                                    { name: 'Chronicle', matches: 512, winRate: 69, kda: '1.33' },
                                    { name: 'Leo', matches: 489, winRate: 67, kda: '1.30' },
                                    { name: 'Crashies', matches: 465, winRate: 64, kda: '1.27' }
                                ]}
                                delay={0.3}
                            />
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
