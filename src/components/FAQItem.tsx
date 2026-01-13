'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Tag, ChevronUp } from 'lucide-react';

interface FAQItemProps {
    question: string;
    answer: string;
    category: string;
    delay?: number;
}

const FAQItem: React.FC<FAQItemProps> = ({
    question,
    answer,
    category,
    delay = 0
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const getCategoryColor = () => {
        switch (category) {
            case 'Account': return 'bg-[#ff4655]';
            case 'Gameplay': return 'bg-[#3498db]';
            case 'Technical': return 'bg-[#f39c12]';
            case 'Billing': return 'bg-[#9b59b6]';
            // Default to a neutral if unknown, or red
            default: return 'bg-[#ff4655]';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className={`border transition-all duration-300 ${isOpen ? 'bg-[#1b2733] border-white/20' : 'bg-[#1b2733]/40 border-white/10 hover:border-white/30'}`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-6 text-left flex flex-col gap-4 relative group"
            >
                {/* Header Row: Badge & Toggle Icon */}
                <div className="flex items-center justify-between w-full">
                    {/* Category Badge */}
                    <div className={`
                        ${getCategoryColor()} 
                        text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 flex items-center gap-2
                        bg-opacity-90 clip-slant
                    `}>
                        <Tag size={12} />
                        {category}
                    </div>

                    {/* Toggle Icon */}
                    <div className={`text-[#ff4655] transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                        <ChevronDown size={20} />
                    </div>
                </div>

                {/* Question Text */}
                <h3 className={`font-header text-xl md:text-2xl uppercase tracking-wide transition-colors ${isOpen ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                    {question}
                </h3>
            </button>

            {/* Answer Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-8 pt-0">
                            <div className="h-[1px] w-full bg-white/10 mb-4" />
                            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
                                {answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default FAQItem;
