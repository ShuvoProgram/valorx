'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Heart, Eye } from 'lucide-react';

interface HighlightCardProps {
    image: string;
    title: string;
    description: string;
    source: string;
    sourceIcon?: React.ReactNode;
    stats?: {
        views?: string;
        likes?: string;
    };
    link?: string;
    delay?: number;
}

const HighlightCard: React.FC<HighlightCardProps> = ({
    image,
    title,
    description,
    source,
    sourceIcon,
    stats,
    link,
    delay = 0
}) => {
    return (
        <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className="relative group bg-[#1b2733]/30 border border-white/10 overflow-hidden cursor-pointer block"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
        >
            {/* Image */}
            <div className="relative aspect-video overflow-hidden">
                <motion.img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                    variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.1 }
                    }}
                    transition={{ duration: 0.5 }}
                />

                {/* Red Gradient Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#ff4655]/90 via-[#ff4655]/50 to-transparent"
                    variants={{
                        initial: { opacity: 0 },
                        hover: { opacity: 1 }
                    }}
                    transition={{ duration: 0.3 }}
                />

                {/* Source Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-sm flex items-center gap-2 text-xs font-bold">
                    {sourceIcon}
                    <span>{source}</span>
                </div>

                {/* External Link Icon */}
                {link && (
                    <motion.div
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white flex items-center justify-center"
                        variants={{
                            initial: { scale: 0 },
                            hover: { scale: 1 }
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <ExternalLink size={18} />
                    </motion.div>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="font-header text-xl text-white mb-2 group-hover:text-[#ff4655] transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                    {description}
                </p>

                {/* Stats */}
                {stats && (
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                        {stats.views && (
                            <div className="flex items-center gap-1">
                                <Eye size={14} />
                                <span className="font-bold">{stats.views}</span>
                            </div>
                        )}
                        {stats.likes && (
                            <div className="flex items-center gap-1">
                                <Heart size={14} />
                                <span className="font-bold">{stats.likes}</span>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Border Accent */}
            <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#ff4655] to-transparent"
                variants={{
                    initial: { width: '0%' },
                    hover: { width: '100%' }
                }}
                transition={{ duration: 0.4 }}
            />
        </motion.a>
    );
};

export default HighlightCard;
