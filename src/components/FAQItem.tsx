'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Tag } from 'lucide-react';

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
            case 'Account': return '#ff4655';
            case 'Gameplay': return '#3498db';
            case 'Technical': return '#f39c12';
            case 'Billing': return '#9b59b6';
            default: return '#ff4655';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="bg-[#1b2733]/40 border border-white/10 overflow-hidden hover:border-[#ff4655]/30 transition-colors"
        >
            {/* Question Header */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-5 text-left flex items-start justify-between gap-4 group"
            >
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div
                            className="px-2 py-1 text-xs uppercase flex items-center gap-1"
                            style={{ backgroundColor: getCategoryColor(), color: 'white' }}
                        >
                            <Tag size={10} />
                            {category}
                        </div>
                    </div>
                    <h3 className="text-white group-hover:text-[#ff4655] transition-colors">
                        {question}
                    </h3>
                </div>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[#ff4655] mt-1"
                >
                    <ChevronDown size={20} />
                </motion.div>
            </button>

            {/* Answer Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 pt-0 border-t border-white/10">
                            <p className="text-gray-400 leading-relaxed mt-4">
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
