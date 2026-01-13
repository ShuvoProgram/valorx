'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, Newspaper, FileText, Lightbulb, TrendingUp } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';
import NewsCard from '@/components/NewsCard';
import PatchNoteCard from '@/components/PatchNoteCard';
import InsightCard from '@/components/InsightCard';

export default function NewsPage() {
    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                {/* Section 1: Latest News & Updates */}
                <section className="relative min-h-screen flex items-center px-4 md:px-24 pt-20 overflow-hidden">
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0f1923] via-[#1b2733] to-[#0f1923] opacity-50" />

                    <div className="relative z-10 max-w-7xl mx-auto w-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[2px] w-12 bg-[#ff4655]" />
                            <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                // LATEST UPDATES
                            </span>
                        </div>

                        <AnimatedText
                            text="STAY INFORMED"
                            className="font-header text-4xl md:text-8xl leading-[0.85] text-white mb-8"
                        />

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-xl text-gray-400 max-w-3xl mb-12 leading-relaxed"
                        >
                            Get the latest news, updates, and announcements from the world of VALORX.
                        </motion.p>

                        {/* News Section Header */}
                        <div className="mb-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="flex items-center gap-4"
                            >
                                <Newspaper className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-4xl text-white">LATEST NEWS</h2>
                            </motion.div>
                        </div>

                        {/* News Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                            {/* Featured Article */}
                            <NewsCard
                                image="/assets/img/LNY_Sage-1_TravelPrep.jpg"
                                category="Event"
                                title="Lunar New Year: Sage's Journey"
                                excerpt="Join Sage as she travels home for the holidays. Unlock exclusive travel-themed rewards and discover new lore entries in the latest event pass."
                                date="Jan 14, 2026"
                                featured={true}
                                delay={0}
                            />

                            {/* Regular Articles */}
                            <NewsCard
                                image="/assets/img/Phantom.jpeg"
                                category="Weapon Depth"
                                title="Arsenal Analysis: The Phantom"
                                excerpt="Why the silencer matters more than you think. A deep dive into the spray patterns and damage ranges."
                                date="Jan 12, 2026"
                                delay={0.1}
                            />
                            <NewsCard
                                image="/assets/img/LNY_Sage-2_ShoppingB.jpg"
                                category="Community"
                                title="Night Market: Special Edition"
                                excerpt="Your personal market is back with a twist. Increased chances for Select and Deluxe edition skins this week."
                                date="Jan 10, 2026"
                                delay={0.2}
                            />
                            <NewsCard
                                image="/assets/img/Sheriff.jpeg"
                                category="Meta Watch"
                                title="The Sheriff Economy"
                                excerpt="How the 800-credit hand cannon is reshaping pistol rounds in high-ELO competitive play."
                                date="Jan 8, 2026"
                                delay={0.3}
                            />
                            <NewsCard
                                image="/assets/img/LNY_Sage-5_CallBack.jpg"
                                category="Dev Updates"
                                title="Voice of the Agent"
                                excerpt="Recording session insights: How we capture the personality of our agents through voice lines."
                                date="Jan 6, 2026"
                                delay={0.4}
                            />
                            <NewsCard
                                image="/assets/img/LNY_Sage-2_ShoppingC.jpg"
                                category="Art Team"
                                title="Concepting Casual Wear"
                                excerpt="The design philosophy behind the 'Day Off' player cards and how we dress agents outside of battle."
                                date="Jan 4, 2026"
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 2: Patch Notes */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-4"
                            >
                                <FileText className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-5xl md:text-6xl text-white">PATCH NOTES</h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-3xl"
                            >
                                Stay up to date with the latest balance changes, bug fixes, and updates to the game.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                            <PatchNoteCard
                                version="8.2"
                                date="January 9, 2026"
                                highlights={[
                                    'New Agent: Shadow - Controller class with vision manipulation',
                                    'Ascent map rework with updated B site',
                                    'Phantom damage falloff adjusted',
                                    'Ranked matchmaking improvements'
                                ]}
                                changes={[
                                    { type: 'new', description: 'Shadow: New controller agent with smoke and vision abilities' },
                                    { type: 'buff', description: 'Phantom: Increased damage at medium range from 35 to 39' },
                                    { type: 'nerf', description: 'Operator: Price increased from 4700 to 5000 credits' },
                                    { type: 'fix', description: 'Fixed bug where Sage wall could be placed in invalid locations' },
                                    { type: 'fix', description: 'Resolved audio issues with gunfire on Bind' },
                                    { type: 'buff', description: 'Brimstone: Stim beacon duration increased by 2 seconds' }
                                ]}
                                delay={0}
                            />
                            <PatchNoteCard
                                version="8.1"
                                date="December 15, 2025"
                                highlights={[
                                    'Holiday event: Winter Wonderland starts',
                                    'Agent balance updates for competitive play',
                                    'Quality of life improvements',
                                    'Bug fixes and performance optimization'
                                ]}
                                changes={[
                                    { type: 'nerf', description: 'Jett: Dash distance reduced by 10%' },
                                    { type: 'buff', description: 'Breach: Flashpoint charge time reduced' },
                                    { type: 'fix', description: 'Fixed peeker advantage on 128 tick servers' },
                                    { type: 'new', description: 'Added match history filtering options' },
                                    { type: 'fix', description: 'Improved hit registration across all weapons' }
                                ]}
                                delay={0.1}
                            />
                            <PatchNoteCard
                                version="8.0"
                                date="November 28, 2025"
                                highlights={[
                                    'Episode 08 launch - New season begins',
                                    'Battle Pass with 50+ new items',
                                    'Competitive tier adjustments',
                                    'New game mode: Escalation'
                                ]}
                                changes={[
                                    { type: 'new', description: 'Escalation game mode: Progress through weapon tiers' },
                                    { type: 'buff', description: 'Sheriff: Headshot damage increased to 160' },
                                    { type: 'nerf', description: 'Spectre: Running accuracy decreased by 15%' },
                                    { type: 'fix', description: 'Map exploits on Haven patched' },
                                    { type: 'new', description: 'Competitive penalties for AFK players increased' }
                                ]}
                                delay={0.2}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 3: Developer Insights */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#1b2733] to-[#0f1923]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center justify-center gap-4 mb-4"
                            >
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                                <Lightbulb className="text-[#ff4655]" size={32} />
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                DEVELOPER INSIGHTS
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                Go behind the scenes and learn about the design decisions, creative processes, and technical challenges in developing VALORX.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            <InsightCard
                                image="/assets/img/California Sand DL TYPE_dl.png"
                                category="Game Design"
                                title="Designing Deadlock"
                                excerpt="From prototype to release: The journey of creating a Sentinel focused on trapping and area denial."
                                author={{ name: "Nicholas Wu", role: "Game Designer" }}
                                readTime="9 min"
                                delay={0}
                            />
                            <InsightCard
                                image="/assets/img/LNY_Sage-2_ShoppingA.jpg"
                                category="World Building"
                                title="Environmental Storytelling"
                                excerpt="How we place narrative clues in the background art of maps and menus."
                                author={{ name: "Lydia Zen", role: "Env. Lead" }}
                                readTime="6 min"
                                delay={0.1}
                            />
                            <InsightCard
                                image="/assets/img/Operator.jpeg"
                                category="Balance"
                                title="The Art of the Operator"
                                excerpt="Balancing the most powerful weapon in the game: Costs, scope speeds, and movement penalties."
                                author={{ name: "Penguin", role: "Balance Lead" }}
                                readTime="11 min"
                                delay={0.2}
                            />
                            <InsightCard
                                image="/assets/img/Vandal.jpeg"
                                category="Audio"
                                title="Weapon Sound Design"
                                excerpt="Creating the satisfying 'crunch' of a Vandal headshot and distinctive firing sounds."
                                author={{ name: "Peter Zinda", role: "Audio Director" }}
                                readTime="5 min"
                                delay={0.3}
                            />
                            <InsightCard
                                image="/assets/img/China_CG_A2_Full.jpg"
                                category="Animation"
                                title="Rigging Jett's Dash"
                                excerpt="A technical look at how we stretch and squash character models during high-speed mobility abilities."
                                author={{ name: "Sean McSheehan", role: "Animator" }}
                                readTime="8 min"
                                delay={0.4}
                            />
                            <InsightCard
                                image="/assets/img/LNY_Sage-6_WrapUp.jpg"
                                category="Production"
                                title="Cinematic Post-Production"
                                excerpt="Adding the final polish, lighting, and color grading to our seasonal cinematic trailers."
                                author={{ name: "Blur Studio", role: "Partner" }}
                                readTime="10 min"
                                delay={0.5}
                            />
                        </div>

                        {/* Newsletter CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center bg-[#1b2733]/50 backdrop-blur-sm border border-white/10 p-12"
                        >
                            <TrendingUp className="text-[#ff4655] mx-auto mb-4" size={48} />
                            <h3 className="font-header text-3xl text-white mb-4">STAY IN THE LOOP</h3>
                            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                                Subscribe to our newsletter to get the latest news, patch notes, and developer insights delivered directly to your inbox.
                            </p>
                            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-3 bg-[#0f1923] border border-white/20 text-white placeholder-gray-500 focus:border-[#ff4655] focus:outline-none transition-colors"
                                />
                                <button className="px-8 py-3 bg-[#ff4655] text-white font-bold text-sm tracking-wider uppercase hover:bg-white hover:text-[#ff4655] transition-colors">
                                    SUBSCRIBE
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </>
    );
}
