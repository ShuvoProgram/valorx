'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Crosshair, Target, Zap, Wind, Droplets, Activity, Skull,
    ArrowUpRight, Flame, Shield, Globe, MapPin
} from 'lucide-react';
import CharacterHolodeck from './CharacterHolodeck';

// Agent Data
const AGENTS = [
    {
        id: 0,
        name: "JETT",
        role: "DUELIST",
        origin: "SOUTH KOREA",
        bio: "Representing South Korea, Jett's agile and evasive fighting style lets her take risks no one else can. She runs circles around every skirmish, cutting enemies up before they even know what hit them.",
        color: 0x00f0ff,
        abilities: [
            { name: "Cloudburst", icon: Wind, desc: "Instantly throw a projectile that expands into a brief vision-blocking cloud." },
            { name: "Updraft", icon: ArrowUpRight, desc: "Instantly propel Jett high into the air." },
            { name: "Tailwind", icon: Activity, desc: "Instantly propel Jett in the direction she is moving." },
            { name: "Blade Storm", icon: Crosshair, desc: "Equip a set of highly accurate throwing knives that recharge on killing an opponent." }
        ],
        img: "/assets/img/VALORANT_Jett_Dark.png"
    },
    {
        id: 1,
        name: "PHOENIX",
        role: "DUELIST",
        origin: "UNITED KINGDOM",
        bio: "Hailing from the U.K., Phoenix's star power shines through in his fighting style, igniting the battlefield with flash and flare. Whether he's got backup or not, he's rushing in to fight on his own terms.",
        color: 0xff4655,
        abilities: [
            { name: "Blaze", icon: Flame, desc: "Equip a flame wall. Fire to create a line of flame that moves forward." },
            { name: "Curveball", icon: Activity, desc: "Equip a flare orb that takes a curving path and detonates shortly after throwing." },
            { name: "Hot Hands", icon: Zap, desc: "Equip a fireball. Fire to throw a fireball that explodes after a set amount of time." },
            { name: "Run it Back", icon: Activity, desc: "Instantly place a marker at Phoenix's location." }
        ],
        img: "/assets/img/VALORANT_Phoenix_Dark.png"
    },
    {
        id: 2,
        name: "SAGE",
        role: "SENTINEL",
        origin: "CHINA",
        bio: "The stronghold of China, Sage creates safety for herself and her team wherever she goes. From reviving fallen friends to staving off aggressive pushes, she provides a calm center to a hellish fight.",
        color: 0x00ffaa,
        abilities: [
            { name: "Barrier Orb", icon: Shield, desc: "Equip a barrier orb. Fire places a solid wall." },
            { name: "Slow Orb", icon: Droplets, desc: "Equip a slowing orb. Fire to throw a slowing orb forward." },
            { name: "Healing Orb", icon: Activity, desc: "Equip a healing orb. Fire with your crosshairs over a damaged ally." },
            { name: "Resurrection", icon: Target, desc: "Equip a resurrection ability. Fire with your crosshairs placed over a dead ally." }
        ],
        img: "/assets/img/VALORANT_Sage_dark.png"
    },
    {
        id: 3,
        name: "OMEN",
        role: "CONTROLLER",
        origin: "UNKNOWN",
        bio: "A phantom of a memory, Omen hunts in the shadows. He renders enemies blind, teleports across the field, and lets paranoia take hold as his foe scrambles to learn where he might strike next.",
        color: 0x6600ff,
        abilities: [
            { name: "Shrouded Step", icon: Activity, desc: "Equip a shadow walk ability and see its range indicator." },
            { name: "Paranoia", icon: Skull, desc: "Instantly fire a shadow projectile forward." },
            { name: "Dark Cover", icon: Globe, desc: "Equip a shadow orb and see its range indicator." },
            { name: "From Shadows", icon: MapPin, desc: "Equip a tactical map. Fire to begin teleporting to the selected location." }
        ],
        img: "/assets/img/VALORANT_Omen_Dark.png"
    }
];

const CharacterShowcaseSection: React.FC = () => {
    const [activeId, setActiveId] = useState(0);
    const activeChar = AGENTS[activeId];

    return (
        <section className="relative py-24 bg-[#0f1923] border-t border-white/5 overflow-hidden">
            {/* Background Watermark */}
            <div className="absolute top-10 left-10 pointer-events-none z-0">
                <h1 className="text-[12rem] font-header text-white opacity-[0.02] leading-none">PROTOCOL</h1>
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="flex items-center gap-4 mb-8">
                    <div className="bg-[#ff4655] p-2 rounded-sm animate-pulse">
                        <Target color="white" size={24} />
                    </div>
                    <h2 className="text-5xl font-header text-white tracking-wide">AGENT ROSTER</h2>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                </div>

                {/* Main Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* LEFT: 3D MODEL (Span 5) */}
                    <div className="lg:col-span-5 relative h-[400px] lg:h-[700px] border border-white/10 bg-[#1b2733]/20 backdrop-blur-sm rounded-sm overflow-hidden group">
                        {/* HUD Elements */}
                        <div className="absolute top-4 left-4 z-20 flex gap-2">
                            <span className="text-[10px] font-mono text-[#00f0ff] border border-[#00f0ff] px-2 py-0.5 uppercase tracking-widest">Signal Strong</span>
                            <span className="text-[10px] font-mono text-[#ff4655] border border-[#ff4655] px-2 py-0.5 uppercase tracking-widest animate-pulse">Live Feed</span>
                        </div>
                        <div className="absolute bottom-4 right-4 z-20 text-right">
                            <div className="text-6xl font-header text-white/10 leading-none">0{activeChar.id + 1}</div>
                        </div>

                        {/* 3D Scene */}
                        <CharacterHolodeck character={activeChar} />

                        {/* Tech Scanline Overlay */}
                        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/3/3a/Transparent_grid_pattern.png')] opacity-[0.03] pointer-events-none" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923] via-transparent to-transparent z-10" />
                    </div>

                    {/* RIGHT: BIO & SELECTOR (Span 7) */}
                    <div className="lg:col-span-7 flex flex-col justify-between pl-0 lg:pl-12">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeChar.id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4, ease: "circOut" }}
                                className="flex-1"
                            >
                                {/* Role & Name */}
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex flex-col">
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.2 }}
                                            className="text-xl font-header tracking-widest text-gray-400 flex items-center gap-2"
                                        >
                                            <span className="w-2 h-2 bg-[#ff4655] rounded-full" />
                                            {activeChar.role}
                                        </motion.span>
                                        <h1 className="text-5xl md:text-8xl font-header text-white leading-[0.85] tracking-tight">{activeChar.name}</h1>
                                    </div>
                                    <div className="hidden md:block text-right">
                                        <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">Origin</div>
                                        <div className="text-2xl font-header text-white">{activeChar.origin}</div>
                                    </div>
                                </div>

                                {/* Bio Text */}
                                <div className="relative border-l-2 border-[#ff4655] pl-6 py-2 mb-10 bg-gradient-to-r from-white/5 to-transparent">
                                    <p className="text-gray-300 leading-relaxed text-lg font-medium max-w-2xl">
                                        {activeChar.bio}
                                    </p>
                                </div>

                                {/* Abilities Grid */}
                                <div className="mb-8">
                                    <h4 className="text-sm font-mono text-white/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Zap size={14} /> Ability Set
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {activeChar.abilities.map((abil, i) => (
                                            <div key={i} className="flex items-start gap-4 p-3 border border-white/10 hover:bg-white/5 transition-colors group cursor-pointer">
                                                <div className="w-12 h-12 flex-shrink-0 bg-[#0f1923] border border-white/20 flex items-center justify-center group-hover:border-[#ff4655] transition-colors">
                                                    <abil.icon className="text-white w-6 h-6 group-hover:scale-110 transition-transform" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-white uppercase mb-1 group-hover:text-[#ff4655] transition-colors">{abil.name}</div>
                                                    <p className="text-xs text-gray-500 leading-tight">{abil.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Character Selector (Bottom) */}
                        <div className="pt-8 border-t border-white/10">
                            <div className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Select Agent</div>
                            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                                {AGENTS.map((agent) => (
                                    <button
                                        key={agent.id}
                                        onClick={() => setActiveId(agent.id)}
                                        className={`
                      relative flex-shrink-0 w-24 h-24 border transition-all duration-300 overflow-hidden group
                      ${activeId === agent.id ? 'border-[#ff4655] scale-105' : 'border-white/20 hover:border-white/50 opacity-60 hover:opacity-100'}
                    `}
                                    >
                                        <img src={agent.img} className="w-full h-full object-cover object-top scale-150 group-hover:scale-125 transition-transform duration-500" alt={agent.name} />
                                        {/* Hover Name Overlay */}
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="font-header text-xl text-white">{agent.name}</span>
                                        </div>
                                        {/* Active Indicator */}
                                        {activeId === agent.id && (
                                            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#ff4655]" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CharacterShowcaseSection;
