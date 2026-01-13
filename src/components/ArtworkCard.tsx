'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, Monitor } from 'lucide-react';

interface ArtworkCardProps {
    image: string;
    title: string;
    resolutions: string[];
    category: string;
    delay?: number;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({
    image,
    title,
    resolutions,
    category,
    delay = 0
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className="relative group cursor-pointer bg-[#1b2733]/40 border border-white/10 overflow-hidden"
        >
            {/* Image Preview */}
            <div className="relative aspect-video overflow-hidden">
                <motion.img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                    variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.05 }
                    }}
                    transition={{ duration: 0.5 }}
                />

                {/* Gradient Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                    variants={{
                        initial: { opacity: 0.5 },
                        hover: { opacity: 1 }
                    }}
                />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 bg-[#ff4655] text-xs font-bold tracking-wider uppercase">
                    {category}
                </div>
            </div>

            {/* Info Section */}
            <div className="p-4">
                <h3 className="font-header text-xl text-white mb-3">{title}</h3>

                {/* Resolutions */}
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <Monitor size={14} className="text-gray-500" />
                    {resolutions.map((res, i) => (
                        <span key={i} className="text-xs text-gray-400 font-bold">
                            {res}{i < resolutions.length - 1 && ' •'}
                        </span>
                    ))}
                </div>

                {/* Download Button */}
                <motion.a
                    href={image}
                    download
                    className="w-full py-3 bg-transparent border-2 border-[#ff4655] text-[#ff4655] font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#ff4655] hover:text-white transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Download size={14} />
                    DOWNLOAD WALLPAPER
                </motion.a>
            </div>

            {/* Hover Glow Effect */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[#ff4655]/10 to-transparent pointer-events-none"
                variants={{
                    initial: { opacity: 0 },
                    hover: { opacity: 1 }
                }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
};

export default ArtworkCard;
