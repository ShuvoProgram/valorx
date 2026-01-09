'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User, ArrowRight } from 'lucide-react';

interface InsightCardProps {
    image: string;
    category: string;
    title: string;
    excerpt: string;
    author: {
        name: string;
        role: string;
    };
    readTime: string;
    delay?: number;
}

const InsightCard: React.FC<InsightCardProps> = ({
    image,
    category,
    title,
    excerpt,
    author,
    readTime,
    delay = 0
}) => {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className="relative group cursor-pointer bg-[#1b2733]/30 border border-white/10 overflow-hidden"
        >
            {/* Image */}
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

                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-sm text-[#ff4655] text-xs font-bold tracking-wider uppercase">
                    {category}
                </div>

                {/* Read Time */}
                <div className="absolute top-3 right-3 px-3 py-1 bg-black/80 backdrop-blur-sm text-white text-xs font-bold flex items-center gap-1">
                    <Clock size={12} />
                    {readTime}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="font-header text-xl text-white mb-3 group-hover:text-[#ff4655] transition-colors line-clamp-2">
                    {title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                    {excerpt}
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff4655] to-[#ff6b78] flex items-center justify-center text-white font-bold">
                            {author.name.charAt(0)}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">{author.name}</p>
                            <p className="text-xs text-gray-500">{author.role}</p>
                        </div>
                    </div>

                    <motion.div
                        className="text-[#ff4655]"
                        variants={{
                            initial: { x: 0 },
                            hover: { x: 5 }
                        }}
                    >
                        <ArrowRight size={20} />
                    </motion.div>
                </div>
            </div>

            {/* Hover Glow */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[#ff4655]/10 to-transparent pointer-events-none"
                variants={{
                    initial: { opacity: 0 },
                    hover: { opacity: 1 }
                }}
                transition={{ duration: 0.3 }}
            />
        </motion.article>
    );
};

export default InsightCard;
