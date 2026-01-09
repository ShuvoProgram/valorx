import React from 'react';
import { motion } from 'framer-motion';

interface TacticalButtonProps {
    children: React.ReactNode;
    primary?: boolean;
    onClick?: () => void;
}

const TacticalButton: React.FC<TacticalButtonProps> = ({ children, primary, onClick }) => (
    <motion.button
        whileHover="hover"
        whileTap="tap"
        onClick={onClick}
        initial="initial"
        variants={{
            initial: { scale: 1 },
            hover: { scale: 1.02 },
            tap: { scale: 0.98 }
        }}
        className={`relative group px-8 py-4 font-header text-xl tracking-wider uppercase ${primary ? 'bg-[#ff4655] text-white' : 'bg-transparent border border-white/20 text-white'
            }`}
    >
        <div
            className={`absolute inset-0 ${primary ? 'bg-[#ff4655]' : 'bg-transparent'
                } transition-colors duration-300 cut-corner`}
        />
        {primary && (
            <motion.div
                className="absolute inset-0 bg-black cut-corner origin-left"
                variants={{
                    initial: { scaleX: 0 },
                    hover: { scaleX: 1 }
                }}
                transition={{ duration: 0.3, ease: "circOut" }}
            />
        )}
        <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors">
            {children}
        </span>
    </motion.button>
);

export default TacticalButton;
