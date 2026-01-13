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
import VideoModal from '@/components/VideoModal';
import { useMediaData } from '@/hooks/useMediaData';

interface VideoData {
    title: string;
    url: string;
}

export default function MediaPage() {
    const { videos, wallpapers } = useMediaData();
    const [selectedVideo, setSelectedVideo] = React.useState<VideoData | null>(null);

    const handleVideoClick = (video: VideoData) => {
        setSelectedVideo(video);
    };
    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                {/* Section 1: Videos & Trailers Hero */}
                <section className="relative min-h-screen flex items-center px-4 md:px-24 pt-20 pb-20 overflow-hidden">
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
                            className="font-header text-4xl md:text-8xl leading-[0.85] text-white mb-8"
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
                                {videos.map((video, index) => (
                                    <VideoCard
                                        key={video.id}
                                        title={video.title}
                                        thumbnail={video.thumbnail}
                                        duration={video.duration}
                                        views={video.views}
                                        category={video.category}
                                        delay={index * 0.1}
                                        onClick={() => handleVideoClick({
                                            title: video.title,
                                            url: video.url
                                        })}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <VideoModal
                        isOpen={selectedVideo !== null}
                        onClose={() => setSelectedVideo(null)}
                        videoUrl={selectedVideo?.url || ''}
                        title={selectedVideo?.title || ''}
                    />

                    {/* Scroll Indicator */}
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
                    >
                        <div className="w-[1px] h-12 bg-white" />
                        <span className="text-[10px] tracking-widest uppercase text-white">Scroll</span>
                    </motion.div>
                </section>

                {/* Section 2: Screenshots Gallery */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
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
                            {wallpapers.map((wallpaper, index) => (
                                <ScreenshotCard
                                    key={wallpaper.id}
                                    image={wallpaper.url}
                                    title={wallpaper.title}
                                    category={wallpaper.category}
                                    delay={index * 0.05}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section 3: Artwork & Wallpapers */}
                <section className="py-24 px-4 md:px-24 bg-[#1b2733]">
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
                                image="/assets/img/China_PreRegistration_KV.jpg"
                                title="China Launch Celebration"
                                resolutions={['1920x1080']}
                                category="Event Art"
                                delay={0}
                            />
                            <ArtworkCard
                                image="/assets/img/LNY_Sage-4_BeachDay.jpg"
                                title="Sage: Day Off"
                                resolutions={['1920x1080']}
                                category="Agent Art"
                                delay={0.1}
                            />
                            <ArtworkCard
                                image="/assets/img/China_CG_Haven_Overlook.jpg"
                                title="Haven Panorama"
                                resolutions={['1920x1080', '3840x2160']}
                                category="Map Art"
                                delay={0.2}
                            />
                            <ArtworkCard
                                image="/assets/img/Valorant_CloseBeta_Final_design.jpg"
                                title="Beta Era Concepts"
                                resolutions={['1920x1080']}
                                category="Concept Art"
                                delay={0.3}
                            />
                            <ArtworkCard
                                image="/assets/img/DL_Tease_16x9_v1.jpg"
                                title="Deadlock Teaser"
                                resolutions={['1920x1080']}
                                category="Agent Art"
                                delay={0.4}
                            />
                            <ArtworkCard
                                image="/assets/img/China_CG_EndMap_Full.jpg"
                                title="Cinematic Environments"
                                resolutions={['1920x1080', '3840x2160']}
                                category="Cinematic Art"
                                delay={0.5}
                            />
                        </div>
                    </div>
                </section>

                {/* Section 4: Community Highlights */}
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
                                image="/assets/img/China_CG_A2_Full.jpg"
                                title="Jett: Aerial Ace"
                                description="Watch the most incredible aerial plays and updraft outplays from the latest compiled highlights."
                                source="YouTube"
                                sourceIcon={<Youtube size={14} />}
                                stats={{ views: '4.2M', likes: '210K' }}
                                link="https://www.youtube.com/watch?v=kYmX3fO_Xzw"
                                delay={0}
                            />
                            <HighlightCard
                                image="/assets/img/LNY_Sage-6_WrapUp.jpg"
                                title="Fan Art: Sage's Rest"
                                description="Stunning community artwork showcasing a rare peaceful moment for Sage."
                                source="Twitter"
                                sourceIcon={<Twitter size={14} />}
                                stats={{ likes: '18.5K' }}
                                link="https://twitter.com/PlayVALORANT"
                                delay={0.1}
                            />
                            <HighlightCard
                                image="/assets/img/Operator.jpeg"
                                title="Operator Masterclass"
                                description="Learn how to hold angles and flick like a pro with this deep dive guide."
                                source="YouTube"
                                sourceIcon={<Youtube size={14} />}
                                stats={{ views: '950K', likes: '48K' }}
                                link="https://www.youtube.com/watch?v=hhlgphVf-1g"
                                delay={0.2}
                            />
                            <HighlightCard
                                image="/assets/img/LNY_Sage-3_NightMarket.jpg"
                                title="Cosplay: Night Market"
                                description="Incredible detail in this real-life recreation of the Night Market atmosphere."
                                source="Instagram"
                                sourceIcon={<Twitter size={14} />}
                                stats={{ likes: '32K' }}
                                link="https://www.instagram.com/valorant/"
                                delay={0.3}
                            />
                            <HighlightCard
                                image="/assets/img/California Sand DL TYPE_dl.png"
                                title="Deadlock Agent Guide"
                                description="Master the newest sentinel with these essential setups and strategies."
                                source="YouTube"
                                sourceIcon={<Youtube size={14} />}
                                stats={{ views: '600K', likes: '25K' }}
                                link="https://www.youtube.com/watch?v=B7b4Fv5_z6c"
                                delay={0.4}
                            />
                            <HighlightCard
                                image="/assets/img/Vandal.jpeg"
                                title="VCT: Championship Moment"
                                description="The final round that decided everything. Witness history in the making."
                                source="Twitch"
                                sourceIcon={<Twitch size={14} />}
                                stats={{ views: '2.5M', likes: '150K' }}
                                link="https://www.twitch.tv/valorant"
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
