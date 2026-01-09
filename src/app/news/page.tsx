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
                <section className="relative min-h-screen flex items-center px-8 md:px-24 pt-20 overflow-hidden">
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
                            className="font-header text-6xl md:text-8xl leading-[0.85] text-white mb-8"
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
                                image="https://picsum.photos/seed/news-featured/1200/600"
                                category="Major Update"
                                title="Episode 08 Act II: Shadows Rising - Major Content Drop"
                                excerpt="The biggest update of the year is here! Experience new agents, maps, and game modes in Episode 08 Act II. Plus, exclusive Battle Pass content and competitive changes."
                                date="Jan 9, 2026"
                                featured={true}
                                delay={0}
                            />

                            {/* Regular Articles */}
                            <NewsCard
                                image="https://picsum.photos/seed/news1/800/450"
                                category="Announcement"
                                title="VCT Champions 2026 Dates Announced"
                                excerpt="Mark your calendars! The biggest tournament of the year returns this summer with $2M prize pool."
                                date="Jan 8, 2026"
                                delay={0.1}
                            />
                            <NewsCard
                                image="https://picsum.photos/seed/news2/800/450"
                                category="Event"
                                title="Limited Time Game Mode: Replication Returns"
                                excerpt="Fan-favorite mode is back for two weeks. Everyone plays the same agent in this chaotic 5v5 experience."
                                date="Jan 7, 2026"
                                delay={0.2}
                            />
                            <NewsCard
                                image="https://picsum.photos/seed/news3/800/450"
                                category="Esports"
                                title="Team Liquid Wins Masters Tournament"
                                excerpt="In a thrilling grand finals, Team Liquid secures their first international trophy of the year."
                                date="Jan 6, 2026"
                                delay={0.3}
                            />
                            <NewsCard
                                image="https://picsum.photos/seed/news4/800/450"
                                category="Update"
                                title="New Skin Collection: Radiant Crisis"
                                excerpt="The premium Radiant Crisis bundle arrives next week featuring animated weapon skins and finishers."
                                date="Jan 5, 2026"
                                delay={0.4}
                            />
                            <NewsCard
                                image="https://picsum.photos/seed/news5/800/450"
                                category="Community"
                                title="Creator Spotlight: Top Community Montages"
                                excerpt="Check out the best community-created content from this month, showcasing incredible plays."
                                date="Jan 4, 2026"
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 2: Patch Notes */}
                <section className="py-24 px-8 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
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

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                <section className="py-24 px-8 md:px-24 bg-gradient-to-b from-[#1b2733] to-[#0f1923]">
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
                                image="https://picsum.photos/seed/insight1/800/450"
                                category="Game Design"
                                title="The Philosophy Behind Agent Design"
                                excerpt="Our lead designer shares insights into how we create balanced and unique agents that fit into the tactical ecosystem."
                                author={{ name: "Sarah Chen", role: "Lead Game Designer" }}
                                readTime="8 min"
                                delay={0}
                            />
                            <InsightCard
                                image="https://picsum.photos/seed/insight2/800/450"
                                category="Art Direction"
                                title="Creating Ascent: From Sketch to Playable Map"
                                excerpt="A deep dive into the art and level design process that brought one of our most iconic maps to life."
                                author={{ name: "Marcus Kim", role: "Art Director" }}
                                readTime="10 min"
                                delay={0.1}
                            />
                            <InsightCard
                                image="https://picsum.photos/seed/insight3/800/450"
                                category="Sound Design"
                                title="Audio Cues: Designing for Competitive Clarity"
                                excerpt="How we balance immersive soundscapes with competitive gameplay requirements for footsteps and abilities."
                                author={{ name: "David Liu", role: "Audio Lead" }}
                                readTime="6 min"
                                delay={0.2}
                            />
                            <InsightCard
                                image="https://picsum.photos/seed/insight4/800/450"
                                category="Technical"
                                title="128-Tick Servers: Why It Matters"
                                excerpt="Our network engineering team explains how high tick rate servers improve hit registration and competitive integrity."
                                author={{ name: "Emma Rodriguez", role: "Network Engineer" }}
                                readTime="7 min"
                                delay={0.3}
                            />
                            <InsightCard
                                image="https://picsum.photos/seed/insight5/800/450"
                                category="Balance"
                                title="Competitive Balance: Our Approach to Patches"
                                excerpt="Understanding our data-driven approach to agent and weapon balance based on millions of matches."
                                author={{ name: "Alex Thompson", role: "Balance Designer" }}
                                readTime="9 min"
                                delay={0.4}
                            />
                            <InsightCard
                                image="https://picsum.photos/seed/insight6/800/450"
                                category="Community"
                                title="Building a Global Esports Ecosystem"
                                excerpt="How we've created one of the fastest-growing esports scenes with VCT and community tournaments."
                                author={{ name: "Jessica Park", role: "Esports Director" }}
                                readTime="11 min"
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
                            <div className="flex gap-4 max-w-md mx-auto">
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
