'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Crown, Award, Star } from 'lucide-react';

interface AgentSpecialistCardProps {
    agentName: string;
    role: string;
    topPlayers: {
        name: string;
        matches: number;
        winRate: number;
        kda: string;
    }[];
    delay?: number;
}

const AgentSpecialistCard: React.FC<AgentSpecialistCardProps> = ({
    agentName,
    role,
    topPlayers,
    delay = 0
}) => {
    const getRoleColor = () => {
        switch (role) {
            case 'Duelist': return '#ff4655';
            case 'Controller': return '#9b59b6';
            case 'Sentinel': return '#3498db';
            case 'Initiator': return '#f39c12';
            default: return '#ff4655';
        }
    };

    const getRoleIcon = () => {
        switch (role) {
            case 'Duelist': return <Star size={16} />;
            case 'Controller': return <Shield size={16} />;
            case 'Sentinel': return <Shield size={16} />;
            case 'Initiator': return <Award size={16} />;
            default: return <Star size={16} />;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className="relative group bg-[#1b2733]/40 border border-white/10 overflow-hidden"
        >
            {/* Header */}
            <div className="p-5 border-b border-white/10">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-header text-2xl text-white">{agentName}</h3>
                    <div
                        className="px-3 py-1 text-xs font-bold uppercase flex items-center gap-1"
                        style={{ backgroundColor: getRoleColor(), color: 'white' }}
                    >
                        {getRoleIcon()}
                        {role}
                    </div>
                </div>
            </div>

            {/* Top Players */}
            <div className="p-5">
                <h4 className="text-xs font-bold tracking-wider uppercase text-gray-400 mb-4">
                    TOP SPECIALISTS
                </h4>
                <div className="space-y-3">
                    {topPlayers.map((player, index) => (
                        <div
                            key={index}
                            className="flex items-start justify-between p-3 bg-[#0f1923]/50 border border-white/5 hover:border-[#ff4655]/30 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                    style={{
                                        backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32'
                                    }}
                                >
                                    {index + 1}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">{player.name}</p>
                                    <p className="text-xs text-gray-500">{player.matches} matches</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-green-400">{player.winRate}%</p>
                                <p className="text-xs text-gray-500">{player.kda} KDA</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Accent */}
            <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent to-transparent"
                style={{
                    background: `linear-gradient(to right, ${getRoleColor()}, transparent)`
                }}
                variants={{
                    initial: { width: '0%' },
                    hover: { width: '100%' }
                }}
                transition={{ duration: 0.4 }}
            />
        </motion.div>
    );
};

export default AgentSpecialistCard;
