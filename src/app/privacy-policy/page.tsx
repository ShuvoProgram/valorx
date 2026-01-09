'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';

export default function PrivacyPolicyPage() {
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
                            text="PRIVACY POLICY"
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
                                    <h2 className="font-header text-2xl text-white mb-4">1. Information We Collect</h2>
                                    <p>We collect information you provide directly to us, including account information, gameplay data, and communication preferences. This helps us provide and improve our services.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">2. How We Use Your Information</h2>
                                    <p>Your information is used to operate, maintain, and improve VALORX services, including matchmaking, anti-cheat systems, and customer support.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">3. Data Security</h2>
                                    <p>We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or destruction.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">4. Cookies and Tracking</h2>
                                    <p>We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and deliver personalized content.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">5. Third-Party Services</h2>
                                    <p>We may share data with trusted third-party service providers who assist in operating our platform, subject to confidentiality agreements.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">6. Your Rights</h2>
                                    <p>You have the right to access, correct, or delete your personal information. Contact our support team to exercise these rights.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">7. Children's Privacy</h2>
                                    <p>Our services are not directed to children under 13. We do not knowingly collect personal information from children.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">8. Contact Us</h2>
                                    <p>If you have questions about this Privacy Policy, please contact us at privacy@valorx.com</p>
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
