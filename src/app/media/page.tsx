'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, Film, Camera, Palette, Users, Youtube, Twitter, Twitch, Upload } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';
import TacticalButton from '@/components/TacticalButton';
import VideoCard from '@/components/VideoCard';
import ScreenshotCard from '@/components/ScreenshotCard';
import ArtworkCard from '@/components/ArtworkCard';
import HighlightCard from '@/components/HighlightCard';

export default function MediaPage() {
    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                {/* Section 1: Videos & Trailers Hero */}
                <section className="relative min-h-screen flex items-center px-8 md:px-24 pt-20 overflow-hidden">
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0f1923] via-[#1b2733] to-[#0f1923] opacity-50" />

                    <div className="relative z-10 max-w-7xl mx-auto w-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[2px] w-12 bg-[#ff4655]" />
                            <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                // MEDIA GALLERY
                            </span>
                        </div>

                        <AnimatedText
                            text="EPIC MOMENTS CAPTURED"
                            className="font-header text-6xl md:text-8xl leading-[0.85] text-white mb-8"
                        />

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-xl text-gray-400 max-w-3xl mb-12 leading-relaxed"
                        >
                            Dive into the world of VALORX through trailers, gameplay highlights, stunning screenshots, and community creations.
                        </motion.p>

                        {/* Video Grid */}
                        <div className="mb-16">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="flex items-center gap-4 mb-8"
                            >
                                <Film className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-4xl text-white">VIDEOS & TRAILERS</h2>
                            </motion.div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <VideoCard
                                    title="Official Launch Trailer - Episode 08"
                                    thumbnail="https://picsum.photos/seed/video1/640/360"
                                    duration="2:45"
                                    views="2.5M"
                                    category="Official"
                                    delay={0}
                                />
                                <VideoCard
                                    title="New Agent Reveal: SHADOW"
                                    thumbnail="https://picsum.photos/seed/video2/640/360"
                                    duration="1:30"
                                    views="1.8M"
                                    category="Agent"
                                    delay={0.1}
                                />
                                <VideoCard
                                    title="Map Walkthrough: Ascent Rework"
                                    thumbnail="https://picsum.photos/seed/video3/640/360"
                                    duration="4:12"
                                    views="950K"
                                    category="Maps"
                                    delay={0.2}
                                />
                                <VideoCard
                                    title="Competitive Highlights - Act II"
                                    thumbnail="https://picsum.photos/seed/video4/640/360"
                                    duration="3:28"
                                    views="1.2M"
                                    category="Gameplay"
                                    delay={0.3}
                                />
                                <VideoCard
                                    title="Cinematic: The Protocol"
                                    thumbnail="https://picsum.photos/seed/video5/640/360"
                                    duration="5:00"
                                    views="3.1M"
                                    category="Cinematic"
                                    delay={0.4}
                                />
                                <VideoCard
                                    title="Battle Pass Overview - Season 8"
                                    thumbnail="https://picsum.photos/seed/video6/640/360"
                                    duration="2:15"
                                    views="875K"
                                    category="News"
                                    delay={0.5}
                                />
                            </div>
                        </div>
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

                {/* Section 2: Screenshots Gallery */}
                <section className="py-24 px-8 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-4"
                            >
                                <Camera className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-5xl md:text-6xl text-white">SCREENSHOTS GALLERY</h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-3xl"
                            >
                                Explore stunning in-game captures showcasing agents, maps, and intense combat moments.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss1/800/450"
                                title="Jett Ultimate Ace"
                                category="Agents"
                                delay={0}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss2/800/450"
                                title="Bind A Site"
                                category="Maps"
                                delay={0.05}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss3/800/450"
                                title="Phantom Headshot"
                                category="Weapons"
                                delay={0.1}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss4/800/450"
                                title="Phoenix Molly"
                                category="Abilities"
                                delay={0.15}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss5/800/450"
                                title="Split B Heaven"
                                category="Maps"
                                delay={0.2}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss6/800/450"
                                title="Operator Clutch"
                                category="Weapons"
                                delay={0.25}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss7/800/450"
                                title="Sage Wall"
                                category="Abilities"
                                delay={0.3}
                            />
                            <ScreenshotCard
                                image="https://picsum.photos/seed/ss8/800/450"
                                title="Haven C Long"
                                category="Maps"
                                delay={0.35}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 3: Artwork & Wallpapers */}
                <section className="py-24 px-8 md:px-24 bg-[#1b2733]">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-4"
                            >
                                <Palette className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-5xl md:text-6xl text-white">ARTWORK & WALLPAPERS</h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-3xl"
                            >
                                Download stunning official artwork and wallpapers to personalize your desktop.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <ArtworkCard
                                image="https://picsum.photos/seed/art1/1920/1080"
                                title="Episode 08 Key Art"
                                resolutions={['1920x1080', '2560x1440', '3840x2160']}
                                category="Episode Art"
                                delay={0}
                            />
                            <ArtworkCard
                                image="https://picsum.photos/seed/art2/1920/1080"
                                title="Agent Gallery - Duelists"
                                resolutions={['1920x1080', '2560x1440']}
                                category="Agent Art"
                                delay={0.1}
                            />
                            <ArtworkCard
                                image="https://picsum.photos/seed/art3/1920/1080"
                                title="Ascent Panorama"
                                resolutions={['1920x1080', '3840x2160']}
                                category="Map Art"
                                delay={0.2}
                            />
                            <ArtworkCard
                                image="https://picsum.photos/seed/art4/1920/1080"
                                title="Battle Pass Collection"
                                resolutions={['1920x1080', '2560x1440', '3840x2160']}
                                category="Event Art"
                                delay={0.3}
                            />
                            <ArtworkCard
                                image="https://picsum.photos/seed/art5/1920/1080"
                                title="Champions Bundle"
                                resolutions={['1920x1080', '2560x1440']}
                                category="Event Art"
                                delay={0.4}
                            />
                            <ArtworkCard
                                image="https://picsum.photos/seed/art6/1920/1080"
                                title="Protocol Operative"
                                resolutions={['1920x1080', '3840x2160']}
                                category="Agent Art"
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 4: Community Highlights */}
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
                                <Users className="text-[#ff4655]" size={32} />
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                COMMUNITY HIGHLIGHTS
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                Celebrating the best moments from our community and esports scene.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            <HighlightCard
                                image="https://picsum.photos/seed/comm1/800/450"
                                title="TenZ Insane 1v5 Clutch"
                                description="Watch as TenZ pulls off an incredible 1v5 clutch in the VCT Grand Finals."
                                source="YouTube"
                                sourceIcon={<Youtube size={14} />}
                                stats={{ views: '1.5M', likes: '95K' }}
                                link="#"
                                delay={0}
                            />
                            <HighlightCard
                                image="https://picsum.photos/seed/comm2/800/450"
                                title="Fan Art: Neon Cityscape"
                                description="Amazing digital artwork by @artist showcasing Neon in a cyberpunk setting."
                                source="Twitter"
                                sourceIcon={<Twitter size={14} />}
                                stats={{ likes: '12.5K' }}
                                link="#"
                                delay={0.1}
                            />
                            <HighlightCard
                                image="https://picsum.photos/seed/comm3/800/450"
                                title="Pro Montage: Aspas Highlights"
                                description="The best plays from Aspas in the 2024 competitive season."
                                source="Twitch"
                                sourceIcon={<Twitch size={14} />}
                                stats={{ views: '850K', likes: '42K' }}
                                link="#"
                                delay={0.2}
                            />
                            <HighlightCard
                                image="https://picsum.photos/seed/comm4/800/450"
                                title="Cosplay: Reyna - Empress"
                                description="Stunning Reyna cosplay by @cosplayer at VCT Champions."
                                source="Twitter"
                                sourceIcon={<Twitter size={14} />}
                                stats={{ likes: '28K' }}
                                link="#"
                                delay={0.3}
                            />
                            <HighlightCard
                                image="https://picsum.photos/seed/comm5/800/450"
                                title="Lineups Guide: Viper - Bind"
                                description="Complete guide to Viper's best lineups on Bind by ProGuides."
                                source="YouTube"
                                sourceIcon={<Youtube size={14} />}
                                stats={{ views: '500K', likes: '32K' }}
                                link="#"
                                delay={0.4}
                            />
                            <HighlightCard
                                image="https://picsum.photos/seed/comm6/800/450"
                                title="Tournament Winner - Team Liquid"
                                description="Team Liquid's championship-winning moment at VCT Masters."
                                source="Twitch"
                                sourceIcon={<Twitch size={14} />}
                                stats={{ views: '2.1M', likes: '120K' }}
                                link="#"
                                delay={0.5}
                            />
                        </div>

                        {/* Submit Content CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center bg-[#1b2733]/50 backdrop-blur-sm border border-white/10 p-12"
                        >
                            <Upload className="text-[#ff4655] mx-auto mb-4" size={48} />
                            <h3 className="font-header text-3xl text-white mb-4">SHARE YOUR CONTENT</h3>
                            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                                Have an epic play, creative artwork, or amazing moment to share? Submit your content for a chance to be featured!
                            </p>
                            <TacticalButton primary>
                                SUBMIT CONTENT
                            </TacticalButton>
                        </motion.div>
                    </div>
                </section>
            </div>
        </>
    );
}
