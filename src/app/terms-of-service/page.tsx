'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Target } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';

export default function TermsOfServicePage() {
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
                            text="TERMS OF SERVICE"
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
                                    <h2 className="font-header text-2xl text-white mb-4">1. Acceptance of Terms</h2>
                                    <p>By accessing and using VALORX services, you accept and agree to be bound by these Terms of Service. If you do not agree, please discontinue use immediately.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">2. Account Registration</h2>
                                    <p>You must create an account to access certain features. You are responsible for maintaining the confidentiality of your account credentials and all activities under your account.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">3. Code of Conduct</h2>
                                    <p>You agree not to engage in cheating, harassment, hate speech, or any behavior that disrupts the gaming experience for others. Violations may result in account suspension or termination.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">4. Intellectual Property</h2>
                                    <p>All content, trademarks, and data on VALORX are the property of VALORX Studios. Unauthorized use, reproduction, or distribution is strictly prohibited.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">5. Purchases and Refunds</h2>
                                    <p>All purchases are final unless otherwise stated in our refund policy. Virtual items have no monetary value outside the game.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">6. Limitation of Liability</h2>
                                    <p>VALORX Studios is not liable for any indirect, incidental, or consequential damages arising from your use of our services.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">7. Modifications</h2>
                                    <p>We reserve the right to modify these Terms at any time. Continued use after changes constitutes acceptance of the new Terms.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">8. Termination</h2>
                                    <p>We may suspend or terminate your account at our discretion for violations of these Terms or for any other reason.</p>
                                </section>

                                <section>
                                    <h2 className="font-header text-2xl text-white mb-4">9. Contact Information</h2>
                                    <p>For questions about these Terms, contact us at legal@valorx.com</p>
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
