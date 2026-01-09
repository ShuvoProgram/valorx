'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar, AlertCircle, Wrench, Zap } from 'lucide-react';

interface PatchChange {
    type: 'buff' | 'nerf' | 'fix' | 'new';
    description: string;
}

interface PatchNoteCardProps {
    version: string;
    date: string;
    changes: PatchChange[];
    highlights: string[];
    delay?: number;
}

const PatchNoteCard: React.FC<PatchNoteCardProps> = ({
    version,
    date,
    changes,
    highlights,
    delay = 0
}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const getChangeIcon = (type: string) => {
        switch (type) {
            case 'buff': return <Zap size={14} className="text-green-500" />;
            case 'nerf': return <AlertCircle size={14} className="text-red-500" />;
            case 'fix': return <Wrench size={14} className="text-blue-500" />;
            case 'new': return <Zap size={14} className="text-[#ff4655]" />;
            default: return null;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="relative bg-[#1b2733]/40 border border-white/10 p-6 hover:border-[#ff4655]/50 transition-all"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="font-header text-3xl text-white mb-2">
                        PATCH {version}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
                        <Calendar size={14} />
                        <span>{date}</span>
                    </div>
                </div>
                <div className="px-4 py-2 bg-[#ff4655] text-white text-xs font-bold tracking-wider uppercase">
                    LATEST
                </div>
            </div>

            {/* Highlights */}
            <div className="mb-4">
                <h4 className="text-sm font-bold tracking-wider uppercase text-gray-400 mb-3">
                    KEY HIGHLIGHTS
                </h4>
                <ul className="space-y-2">
                    {highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                            <span className="text-[#ff4655] mt-1">▸</span>
                            <span>{highlight}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Expand Button */}
            <motion.button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full py-3 border-2 border-[#ff4655] text-[#ff4655] font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#ff4655] hover:text-white transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                {isExpanded ? 'HIDE' : 'VIEW'} FULL CHANGES
                <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronDown size={16} />
                </motion.div>
            </motion.button>

            {/* Expanded Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <h4 className="text-sm font-bold tracking-wider uppercase text-gray-400 mb-3">
                                ALL CHANGES
                            </h4>
                            <ul className="space-y-2">
                                {changes.map((change, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                        {getChangeIcon(change.type)}
                                        <span>{change.description}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Corner Accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#ff4655] to-transparent" />
        </motion.div>
    );
};

export default PatchNoteCard;
