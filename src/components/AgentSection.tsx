'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Agent } from '@/lib/types';

const AGENTS: Agent[] = [
  {
    id: '1',
    name: 'JETT',
    role: 'Duelist',
    description: 'Representing her home country of South Korea, Jett\'s agile and evasive fighting style lets her take risks no one else can.',
    image: 'https://picsum.photos/seed/jett/600/800',
    color: '#ff4655'
  },
  {
    id: '2',
    name: 'SAGE',
    role: 'Sentinel',
    description: 'The stronghold of China, Sage creates safety for herself and her team wherever she goes.',
    image: 'https://picsum.photos/seed/sage/600/800',
    color: '#2ad3ba'
  },
  {
    id: '3',
    name: 'OMEN',
    role: 'Controller',
    description: 'A phantom of a memory, Omen hunts in the shadows. He renders enemies blind, teleports across the field, then lets paranoia take hold.',
    image: 'https://picsum.photos/seed/omen/600/800',
    color: '#5e4ecf'
  }
];

const AgentSection: React.FC = () => {
  const [activeId, setActiveId] = useState(AGENTS[0].id);
  const activeAgent = AGENTS.find(a => a.id === activeId)!;

  return (
    <section className="py-24 px-6 bg-[#ece8e1] text-[#0f1923] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 space-y-8">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-8xl font-anton italic opacity-10 leading-none select-none"
            >
              CHOOSE YOUR AGENT
            </motion.h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeAgent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <span className="text-sm font-bold tracking-tighter text-[#ff4655] uppercase">
                  {/* {activeAgent.role} */}
                </span>
                <h3 className="text-7xl font-anton text-[#0f1923]">{activeAgent.name}</h3>
                <p className="text-lg leading-relaxed max-w-md font-medium opacity-80">
                  {activeAgent.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-4">
              {AGENTS.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setActiveId(agent.id)}
                  className={`w-16 h-16 border-2 transition-all ${activeId === agent.id
                    ? 'border-[#ff4655] scale-110'
                    : 'border-black/10 hover:border-black/30'
                    } bg-white flex items-center justify-center overflow-hidden`}
                >
                  <img src={agent.image} alt={agent.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
                </button>
              ))}
            </div>
          </div>

          <div className="w-full md:w-1/2 relative h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 bg-[#0f1923] clip-slant rotate-3 scale-110 opacity-5"></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAgent.id}
                initial={{ opacity: 0, scale: 0.8, x: 100 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: -100 }}
                transition={{ type: 'spring', damping: 20 }}
                className="relative z-10 w-full h-full flex items-center justify-center"
              >
                <div
                  className="absolute inset-0 z-0 opacity-20 blur-3xl rounded-full"
                  style={{ backgroundColor: activeAgent.color }}
                ></div>
                <img
                  src={activeAgent.image}
                  alt={activeAgent.name}
                  className="h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentSection;
