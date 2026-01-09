'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cookie, Target } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';

export default function CookiePreferencesPage() {
    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                <section className="relative min-h-screen px-8 md:px-24 pt-32 pb-20">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[2px] w-12 bg-[#ff4655]" />
                            <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                // LEGAL
                            </span>
                        </div>

                        <AnimatedText
                            text="COOKIE PREFERENCES"
                            className="font-header text-5xl md:text-7xl leading-[0.85] text-white mb-8"
                        />

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-gray-400 space-y-6"
                        >
                            <p className="text-sm text-gray-500">Last Updated: January 9, 2026</p>

                            <div className="space-y-8">
                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">What Are Cookies?</h2>
                                    <p>Cookies are small text files stored on your device that help us improve your experience on VALORX. They remember your preferences and help us understand how you use our platform.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">Types of Cookies We Use</h2>

                                    <div className="space-y-4 mt-4">
                                        <div className="bg-[#1b2733]/40 border border-white/10 p-4">
                                            <h3 className="text-white mb-2">Essential Cookies</h3>
                                            <p className="text-sm">Required for the platform to function. These cannot be disabled.</p>
                                        </div>

                                        <div className="bg-[#1b2733]/40 border border-white/10 p-4">
                                            <h3 className="text-white mb-2">Performance Cookies</h3>
                                            <p className="text-sm">Help us understand how visitors interact with our platform by collecting anonymous information.</p>
                                        </div>

                                        <div className="bg-[#1b2733]/40 border border-white/10 p-4">
                                            <h3 className="text-white mb-2">Functional Cookies</h3>
                                            <p className="text-sm">Remember your preferences like language settings and region selection.</p>
                                        </div>

                                        <div className="bg-[#1b2733]/40 border border-white/10 p-4">
                                            <h3 className="text-white mb-2">Targeting Cookies</h3>
                                            <p className="text-sm">Used to deliver relevant advertising and track campaign effectiveness.</p>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">Managing Your Preferences</h2>
                                    <p>You can control cookie settings through your browser preferences. Note that disabling certain cookies may limit platform functionality.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">Third-Party Cookies</h2>
                                    <p>We may use third-party services like analytics providers that set their own cookies. These are subject to their respective privacy policies.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">Updates to Cookie Policy</h2>
                                    <p>We may update our cookie practices from time to time. Check this page regularly for any changes.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">Contact Us</h2>
                                    <p>For questions about cookies, contact us at privacy@valorx.com</p>
                                </section>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <footer className="bg-[#111] py-12 border-t border-white/10 text-center text-gray-500 text-xs font-bold tracking-widest">
                    <div className="flex justify-center gap-8 mb-8">
                        <Target size={24} className="text-[#ff4655]" />
                    </div>
                    <p>© 2024 VALORX STUDIOS. ALL RIGHTS RESERVED.</p>
                </footer>
            </div>
        </>
    );
}
