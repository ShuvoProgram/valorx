'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

interface NewsCardProps {
    image: string;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    featured?: boolean;
    delay?: number;
    filter?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({
    image,
    category,
    title,
    excerpt,
    date,
    featured = false,
    delay = 0,
    filter
}) => {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover="hover"
            className={`relative group cursor-pointer overflow-hidden bg-[#1b2733]/30 border border-white/10 ${featured ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
        >
            {/* Image */}
            <div className={`relative overflow-hidden ${featured ? 'aspect-[21/9]' : 'aspect-video'}`}>
                <motion.img
                    src={image}
                    alt={title}
                    className={`w-full h-full object-cover ${filter || ''}`}
                    variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.1 }
                    }}
                    transition={{ duration: 0.5 }}
                />

                {/* Red Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#ff4655]/90 via-[#ff4655]/50 to-transparent"
                    variants={{
                        initial: { opacity: 0 },
                        hover: { opacity: 1 }
                    }}
                    transition={{ duration: 0.3 }}
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#ff4655] text-xs font-bold tracking-wider uppercase flex items-center gap-2">
                    <Tag size={12} />
                    {category}
                </div>

                {/* Date */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-sm text-xs font-bold flex items-center gap-2">
                    <Calendar size={12} />
                    {date}
                </div>
            </div>

            {/* Content */}
            <div className={`p-6 ${featured ? 'md:p-8' : ''}`}>
                <h3 className={`font-header text-white mb-3 group-hover:text-[#ff4655] transition-colors ${featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
                    }`}>
                    {title}
                </h3>
                <p className={`text-gray-400 mb-4 ${featured ? 'text-base md:text-lg' : 'text-sm'} ${featured ? 'line-clamp-3' : 'line-clamp-2'
                    }`}>
                    {excerpt}
                </p>

                {/* Read More */}
                <motion.button
                    className="flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-[#ff4655] group-hover:gap-4 transition-all"
                    whileHover={{ x: 5 }}
                >
                    READ MORE
                    <ArrowRight size={16} />
                </motion.button>
            </div>

            {/* Border Accent */}
            <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#ff4655] to-transparent"
                variants={{
                    initial: { width: '0%' },
                    hover: { width: '100%' }
                }}
                transition={{ duration: 0.4 }}
            />
        </motion.article>
    );
};

export default NewsCard;
