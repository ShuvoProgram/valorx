'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface IssueCardProps {
    title: string;
    description: string;
    status: 'Investigating' | 'In Progress' | 'Fixed';
    platforms: string[];
    lastUpdated: string;
    delay?: number;
}

const IssueCard: React.FC<IssueCardProps> = ({
    title,
    description,
    status,
    platforms,
    lastUpdated,
    delay = 0
}) => {
    const getStatusConfig = () => {
        switch (status) {
            case 'Investigating':
                return {
                    color: '#f39c12',
                    icon: <AlertCircle size={16} />,
                    bg: 'bg-yellow-500/10',
                    border: 'border-yellow-500/30'
                };
            case 'In Progress':
                return {
                    color: '#3498db',
                    icon: <Clock size={16} />,
                    bg: 'bg-blue-500/10',
                    border: 'border-blue-500/30'
                };
            case 'Fixed':
                return {
                    color: '#2ecc71',
                    icon: <CheckCircle size={16} />,
                    bg: 'bg-green-500/10',
                    border: 'border-green-500/30'
                };
        }
    };

    const statusConfig = getStatusConfig();

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className={`bg-[#1b2733]/40 border ${statusConfig.border} hover:border-[#ff4655]/30 transition-all p-5`}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-header text-xl font-bold text-white flex-1 uppercase tracking-wide shadow-black drop-shadow-sm">{title}</h3>
                <div
                    className={`px-3 py-1 ${statusConfig.bg} text-xs font-bold uppercase flex items-center gap-1`}
                    style={{ color: statusConfig.color }}
                >
                    {statusConfig.icon}
                    {status}
                </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                {description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-2">
                    <span className="font-bold uppercase">Platforms:</span>
                    <span>{platforms.join(', ')}</span>
                </div>
                <span>Updated: {lastUpdated}</span>
            </div>
        </motion.div>
    );
};

export default IssueCard;
