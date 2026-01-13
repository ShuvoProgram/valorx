'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Zap, Target, Shield, ChevronRight } from 'lucide-react';
import GlobalStyles from '../components/GlobalStyles';
import VideoBackground from '../components/VideoBackground';
import Navbar from '../components/Navbar';
import AnimatedText from '../components/AnimatedText';
import TacticalButton from '../components/TacticalButton';
import CharacterShowcaseSection from '../components/CharacterShowcaseSection';
import ArsenalSection from '../components/ArsenalSection';
import MapsSection from '../components/MapsSection';
import EsportsSection from '../components/EsportsSection';
import StatsSection from '../components/StatsSection';

export default function Home() {
  return (
    <>
      <GlobalStyles />
      <VideoBackground />
      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center px-4 md:px-24 pt-20 overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-[#ff4655]" />
              <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                EPISODE 08 // ACT II
              </span>
            </div>
            <AnimatedText
              text="DEFY THE LIMITS"
              className="font-header text-7xl md:text-9xl leading-[0.85] text-white mb-6"
            />
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg md:text-xl text-gray-400 max-w-lg mb-10 leading-relaxed font-medium"
            >
              Blend your style and experience on a global, competitive stage. You have 13 rounds to
              attack and defend your side using sharp gunplay and tactical abilities.
            </motion.p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <TacticalButton primary>Play Free</TacticalButton>
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                  <Play fill="currentColor" size={16} />
                </div>
                <span className="uppercase font-bold tracking-widest text-sm text-white">
                  Watch Trailer
                </span>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-50"
          >
            <div className="w-[1px] h-12 bg-white" />
            <span className="text-[10px] tracking-widest uppercase text-white">Scroll</span>
          </motion.div>
        </section>

        {/* Character Showcase Section */}
        <CharacterShowcaseSection />

        {/* Arsenal Section */}
        <ArsenalSection />

        {/* Maps Section */}
        <MapsSection />

        {/* Esports Section */}
        <EsportsSection />

        {/* Stats Section */}
        <StatsSection />

        {/* Call to Action */}
        <section className="py-24 px-6 bg-white text-[#0f1923]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-full md:w-1/2">
              <img
                src="https://picsum.photos/seed/action/800/600"
                alt="Action"
                className="w-full h-[400px] object-cover clip-slant shadow-2xl"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <div className="space-y-4">
                <span className="text-[#ff4655] font-bold text-xs tracking-widest uppercase">
                  // JOIN THE COMPETITION
                </span>
                <h2 className="text-6xl font-header leading-tight">
                  THE SEASON OF SHADOWS IS HERE
                </h2>
                <p className="text-xl opacity-70">
                  Unlock exclusive skins, new maps, and participate in the global tournament. Your
                  legacy starts now.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#0f1923] text-white px-10 py-4 font-bold text-xs tracking-widest clip-slant hover:bg-[#ff4655] transition-all">
                  JOIN THE FIGHT
                </button>
                <button className="border-2 border-[#0f1923] px-10 py-4 font-bold text-xs tracking-widest clip-slant-reverse hover:bg-[#0f1923] hover:text-white transition-all">
                  LEARN MORE
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
