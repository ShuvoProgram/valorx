'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, Image as ImageIcon } from 'lucide-react';

interface ScreenshotCardProps {
    image: string;
    title: string;
    category?: string;
    delay?: number;
}

const ScreenshotCard: React.FC<ScreenshotCardProps> = ({
    image,
    title,
    category,
    delay = 0
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className="relative group cursor-pointer overflow-hidden border border-white/10 bg-[#1b2733]/30"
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

                {/* Dark Overlay on Hover */}
                <motion.div
                    className="absolute inset-0 bg-black/50"
                    variants={{
                        initial: { opacity: 0 },
                        hover: { opacity: 1 }
                    }}
                    transition={{ duration: 0.3 }}
                />

                {/* Title & Download on Hover */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                    variants={{
                        initial: { opacity: 0, y: 20 },
                        hover: { opacity: 1, y: 0 }
                    }}
                    transition={{ duration: 0.3 }}
                >
                    <h3 className="font-header text-xl text-white text-center px-4">
                        {title}
                    </h3>
                    <a
                        href={image}
                        download
                        className="px-4 py-2 bg-[#ff4655] text-white font-bold text-xs tracking-wider uppercase flex items-center gap-2 hover:bg-white hover:text-[#ff4655] transition-colors"
                    >
                        <Download size={14} />
                        DOWNLOAD
                    </a>
                </motion.div>

                {/* Category Badge */}
                {category && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-black/80 backdrop-blur-sm text-xs font-bold tracking-wider uppercase">
                        {category}
                    </div>
                )}
            </div>

            {/* Red Border on Hover */}
            <motion.div
                className="absolute inset-0 border-2 border-[#ff4655] pointer-events-none"
                variants={{
                    initial: { opacity: 0 },
                    hover: { opacity: 1 }
                }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
};

export default ScreenshotCard;
