'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock } from 'lucide-react';

interface VideoCardProps {
    title: string;
    thumbnail: string;
    duration: string;
    views?: string;
    category?: string;
    delay?: number;
    onClick?: () => void;
}

const VideoCard: React.FC<VideoCardProps> = ({
    title,
    thumbnail,
    duration,
    views,
    category,
    delay = 0,
    onClick
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            onClick={onClick}
            className="relative group cursor-pointer overflow-hidden bg-[#1b2733]/30 border border-white/10"
        >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={thumbnail}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Red Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#ff4655]/80 to-[#ff4655]/40"
                    variants={{
                        initial: { opacity: 0 },
                        hover: { opacity: 1 }
                    }}
                    initial="initial"
                    transition={{ duration: 0.3 }}
                />

                {/* Play Icon */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.2 }
                    }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white flex items-center justify-center">
                        <Play fill="white" color="white" size={24} />
                    </div>
                </motion.div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 backdrop-blur-sm flex items-center gap-1 text-xs font-bold">
                    <Clock size={12} />
                    <span>{duration}</span>
                </div>

                {/* Category Badge */}
                {category && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-[#ff4655] text-xs font-bold tracking-wider uppercase">
                        {category}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="p-4">
                <h3 className="font-header text-lg text-white mb-2 line-clamp-2 group-hover:text-[#ff4655] transition-colors">
                    {title}
                </h3>
                {views && (
                    <p className="text-xs text-gray-500 font-bold tracking-wider uppercase">
                        {views} VIEWS
                    </p>
                )}
            </div>

            {/* Border Accent */}
            <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ff4655] to-transparent"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: 'left' }}
            />
        </motion.div>
    );
};

export default VideoCard;
