'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, Zap, Users, Crosshair, Shield, Flame, Wind, Eye, Swords, DollarSign, Trophy, Award, Crown, Star, ChevronRight } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';
import TacticalButton from '@/components/TacticalButton';
import GameModeCard from '@/components/GameModeCard';
import RoleCard from '@/components/RoleCard';
import WeaponCard from '@/components/WeaponCard';
import RankTier from '@/components/RankTier';

export default function GameInfoPage() {
    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                {/* Section 1: Game Overview Hero */}
                <section className="relative min-h-screen flex items-center px-4 md:px-24 pt-20 overflow-hidden">
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0f1923] via-[#1b2733] to-[#0f1923] opacity-50" />

                    {/* Grid Pattern */}
                    <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: `linear-gradient(#ff4655 1px, transparent 1px), linear-gradient(90deg, #ff4655 1px, transparent 1px)`,
                        backgroundSize: '50px 50px'
                    }} />

                    <div className="relative z-10 max-w-7xl mx-auto w-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[2px] w-12 bg-[#ff4655]" />
                            <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                // GAME INFORMATION
                            </span>
                        </div>

                        <AnimatedText
                            text="MASTER THE ART OF TACTICAL WARFARE"
                            className="font-header text-4xl md:text-8xl leading-[0.85] text-white mb-8"
                        />

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-xl text-gray-400 max-w-3xl mb-12 leading-relaxed"
                        >
                            Welcome to VALORX — a 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities. Compete in 13-round matches where strategy, teamwork, and skill determine victory.
                        </motion.p>

                        {/* Key Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            {[
                                { icon: <Target size={40} />, title: '5v5 TACTICAL', desc: 'Competitive team-based gameplay' },
                                { icon: <Zap size={40} />, title: '13 ROUNDS', desc: 'Attack and defend to victory' },
                                { icon: <Crosshair size={40} />, title: 'ABILITY-BASED', desc: 'Unique agent abilities' }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 + i * 0.1 }}
                                    className="bg-[#1b2733]/50 backdrop-blur-sm border border-white/10 p-6 group hover:border-[#ff4655] transition-all duration-300"
                                >
                                    <div className="text-[#ff4655] mb-3">{feature.icon}</div>
                                    <h3 className="font-header text-2xl mb-2 text-white">{feature.title}</h3>
                                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Stats Counter */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="flex flex-wrap gap-8 items-center"
                        >
                            {[
                                { label: 'AGENTS', value: '20+' },
                                { label: 'WEAPONS', value: '17' },
                                { label: 'MAPS', value: '10' },
                                { label: 'GAME MODES', value: '5' }
                            ].map((stat, i) => (
                                <div key={i} className="text-center">
                                    <div className="font-header text-4xl text-[#ff4655] mb-1">{stat.value}</div>
                                    <div className="text-xs text-gray-500 tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
                    >
                        <div className="w-[1px] h-12 bg-white" />
                        <span className="text-[10px] tracking-widest uppercase text-white">Scroll</span>
                    </motion.div>
                </section>

                {/* Section 2: Game Modes */}
                <section className="py-24 px-4 md:px-24 bg-[#0f1923]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 mb-4"
                            >
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                                <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                    // GAME MODES
                                </span>
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white"
                            >
                                CHOOSE YOUR BATTLEFIELD
                            </motion.h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <GameModeCard
                                icon={<Trophy size={40} />}
                                title="COMPETITIVE"
                                description="Ranked matches where your skill and strategy are tested. Climb the ranks from Iron to Radiant."
                                players="5v5"
                                rounds="Up to 25"
                                objective="Plant/Defuse Spike"
                                delay={0}
                            />
                            <GameModeCard
                                icon={<Users size={40} />}
                                title="UNRATED"
                                description="Standard matches without rank implications. Perfect for practice and casual play."
                                players="5v5"
                                rounds="Up to 25"
                                objective="Plant/Defuse Spike"
                                delay={0.1}
                            />
                            <GameModeCard
                                icon={<Zap size={40} />}
                                title="SPIKE RUSH"
                                description="Fast-paced 4-minute rounds with everyone having the same weapon and abilities upgraded."
                                players="5v5"
                                rounds="Best of 7"
                                objective="Plant/Defuse Spike"
                                delay={0.2}
                            />
                            <GameModeCard
                                icon={<Crosshair size={40} />}
                                title="DEATHMATCH"
                                description="Free-for-all gunfight to sharpen your aim. First to 40 kills or highest score in 9 minutes wins."
                                players="14 FFA"
                                objective="Eliminate Enemies"
                                delay={0.3}
                            />
                            <GameModeCard
                                icon={<Target size={40} />}
                                title="CUSTOM GAMES"
                                description="Create your own matches with custom rules, maps, and modes for private matches."
                                players="Custom"
                                objective="Custom Rules"
                                delay={0.4}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 3: Agents System */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center justify-center gap-3 mb-4"
                            >
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                                <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                    // AGENTS SYSTEM
                                </span>
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                FIND YOUR ROLE
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                Every agent brings unique abilities to the battlefield. Choose your role and master your playstyle.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <RoleCard
                                title="DUELIST"
                                description="Aggressive entry fraggers who lead the charge and create opportunities for their team."
                                icon={<Flame size={48} />}
                                color="#ff4655"
                                delay={0}
                            />
                            <RoleCard
                                title="CONTROLLER"
                                description="Masters of area denial who control the battlefield with vision-blocking and area control abilities."
                                icon={<Wind size={48} />}
                                color="#9b59b6"
                                delay={0.1}
                            />
                            <RoleCard
                                title="SENTINEL"
                                description="Defensive anchors who hold the line and protect flanks with traps and healing abilities."
                                icon={<Shield size={48} />}
                                color="#3498db"
                                delay={0.2}
                            />
                            <RoleCard
                                title="INITIATOR"
                                description="Information gatherers who reveal enemy positions and set up their team for success."
                                icon={<Eye size={48} />}
                                color="#f39c12"
                                delay={0.3}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 4: Weapons Arsenal */}
                <section className="py-24 px-4 md:px-24 bg-[#1b2733]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 mb-4"
                            >
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                                <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                    // WEAPONS ARSENAL
                                </span>
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                ARM YOURSELF
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-3xl"
                            >
                                Master a diverse arsenal of weapons across multiple categories. Each weapon has unique stats and recoil patterns that reward practice and precision.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            <WeaponCard name="Classic" category="Sidearm" cost={0} damage="Low" icon={<Swords size={40} />} delay={0} />
                            <WeaponCard name="Stinger" category="SMG" cost={950} damage="Medium" icon={<Target size={40} />} delay={0.05} />
                            <WeaponCard name="Vandal" category="Rifle" cost={2900} damage="High" icon={<Crosshair size={40} />} delay={0.1} />
                            <WeaponCard name="Phantom" category="Rifle" cost={2900} damage="High" icon={<Crosshair size={40} />} delay={0.15} />
                            <WeaponCard name="Operator" category="Sniper" cost={4700} damage="High" icon={<Crosshair size={40} />} delay={0.2} />
                            <WeaponCard name="Odin" category="Heavy" cost={3200} damage="Medium" icon={<Target size={40} />} delay={0.25} />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-12 p-6 bg-[#0f1923]/50 border border-[#ff4655]/30"
                        >
                            <h3 className="font-header text-2xl text-white mb-3 flex items-center gap-2">
                                <DollarSign className="text-[#00f0ff]" />
                                ECONOMY SYSTEM
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Earn credits each round based on kills, assists, and objectives. Manage your economy wisely to buy weapons, shields, and abilities. Coordinate with your team for eco rounds, force buys, and full buy rounds to maximize your chances of victory.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Section 5: Competitive Play */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#1b2733] to-[#0f1923]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center justify-center gap-3 mb-4"
                            >
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                                <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                    // COMPETITIVE PLAY
                                </span>
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                CLIMB THE RANKS
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                Prove your worth on the competitive ladder. From Iron to Radiant, every rank tells a story of skill and dedication.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 mb-12">
                            <RankTier name="Iron" tier={1} color="#4a4a4a" icon={<Shield size={32} />} delay={0} />
                            <RankTier name="Bronze" tier={2} color="#cd7f32" icon={<Shield size={32} />} delay={0.05} />
                            <RankTier name="Silver" tier={3} color="#c0c0c0" icon={<Award size={32} />} delay={0.1} />
                            <RankTier name="Gold" tier={4} color="#ffd700" icon={<Award size={32} />} delay={0.15} />
                            <RankTier name="Platinum" tier={5} color="#00f0ff" icon={<Star size={32} />} delay={0.2} />
                            <RankTier name="Diamond" tier={6} color="#b9f2ff" icon={<Star size={32} />} delay={0.25} />
                            <RankTier name="Immortal" tier={7} color="#ff4655" icon={<Crown size={32} />} delay={0.3} />
                            <RankTier name="Radiant" tier={8} color="#ffdf00" icon={<Crown size={32} />} delay={0.35} />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-[#1b2733]/50 backdrop-blur-sm border border-white/10 p-8"
                        >
                            <h3 className="font-header text-3xl text-white mb-6 text-center">COMPETITIVE STRUCTURE</h3>
                            <div className="grid md:grid-cols-3 gap-6 text-center">
                                <div>
                                    <div className="text-[#ff4655] font-header text-4xl mb-2">9</div>
                                    <div className="text-gray-400 text-sm">EPISODES PER YEAR</div>
                                </div>
                                <div>
                                    <div className="text-[#ff4655] font-header text-4xl mb-2">3</div>
                                    <div className="text-gray-400 text-sm">ACTS PER EPISODE</div>
                                </div>
                                <div>
                                    <div className="text-[#ff4655] font-header text-4xl mb-2">±25</div>
                                    <div className="text-gray-400 text-sm">RR PER MATCH</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 px-4 bg-gradient-to-b from-[#0f1923] to-black">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="font-header text-5xl md:text-6xl text-white mb-6"
                        >
                            READY TO COMPETE?
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-400 mb-8"
                        >
                            Join millions of players worldwide. Download now and start your journey to Radiant.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <TacticalButton primary>
                                PLAY FREE NOW
                            </TacticalButton>
                        </motion.div>
                    </div>
                </section>
            </div>
        </>
    );
}
