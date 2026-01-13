'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, HelpCircle, Mail, AlertTriangle, Send } from 'lucide-react';
import GlobalStyles from '@/components/GlobalStyles';
import Navbar from '@/components/Navbar';
import AnimatedText from '@/components/AnimatedText';
import FAQItem from '@/components/FAQItem';
import IssueCard from '@/components/IssueCard';

export default function SupportPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        category: '',
        subject: '',
        description: ''
    });

    const categories = ['All', 'Account', 'Gameplay', 'Technical', 'Billing'];

    const faqs = [
        {
            question: 'How do I reset my password?',
            answer: 'You can reset your password by clicking on "Forgot Password" on the login page. Enter your email address and follow the instructions sent to your inbox. Make sure to check your spam folder if you don\'t see the email within a few minutes.',
            category: 'Account'
        },
        {
            question: 'Why am I experiencing high ping?',
            answer: 'High ping can be caused by several factors: unstable internet connection, server location far from your region, background downloads, or network congestion. Try using a wired connection, closing background applications, and selecting a server closer to your location.',
            category: 'Technical'
        },
        {
            question: 'How does the ranking system work?',
            answer: 'The competitive ranking system uses a hidden MMR (Matchmaking Rating) combined with visible RR (Rank Rating). You gain or lose RR based on match performance, with wins typically granting +20-30 RR and losses resulting in -15-25 RR. Your performance relative to your rank also affects RR gains.',
            category: 'Gameplay'
        },
        {
            question: 'Can I refund purchased items?',
            answer: 'Yes, you can refund items within 14 days of purchase if they haven\'t been used in a match. Go to your purchase history, select the item, and click "Request Refund". You have a limited number of refund tokens per year.',
            category: 'Billing'
        },
        {
            question: 'How do I enable two-factor authentication?',
            answer: 'Go to Account Settings > Security > Two-Factor Authentication. You can choose between authenticator apps (recommended) or SMS verification. Follow the on-screen instructions to complete the setup.',
            category: 'Account'
        },
        {
            question: 'What are the minimum system requirements?',
            answer: 'Minimum: Windows 10 64-bit, Intel Core 2 Duo E8400, 4GB RAM, Intel HD 4000 GPU. Recommended: Windows 11 64-bit, Intel i5-9400F, 8GB RAM, GTX 1650. For best performance at 144fps+, use a modern CPU and GPU.',
            category: 'Technical'
        },
    ];

    const filteredFAQs = selectedCategory === 'All'
        ? faqs
        : faqs.filter(faq => faq.category === selectedCategory);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Form submission logic would go here
        console.log('Form submitted:', formData);
    };

    return (
        <>
            <GlobalStyles />
            <div className="relative min-h-screen bg-[#0f1923]">
                <Navbar />

                {/* Section 1: FAQ */}
                <section className="relative min-h-screen flex items-center px-4 md:px-24 pt-20 overflow-hidden">
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0f1923] via-[#1b2733] to-[#0f1923] opacity-50" />

                    <div className="relative z-10 max-w-7xl mx-auto w-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-[2px] w-12 bg-[#ff4655]" />
                            <span className="font-mono text-[#ff4655] tracking-widest text-xs">
                                // HELP CENTER
                            </span>
                        </div>

                        <AnimatedText
                            text="GET SUPPORT"
                            className="font-header text-4xl md:text-8xl leading-[0.85] text-white mb-8"
                        />

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-xl text-gray-400 max-w-3xl mb-12 leading-relaxed"
                        >
                            Find answers to common questions, submit a support ticket, or check known issues.
                        </motion.p>

                        {/* FAQ Header */}
                        <div className="mb-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="flex items-center gap-4 mb-6"
                            >
                                <HelpCircle className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-4xl text-white">FREQUENTLY ASKED QUESTIONS</h2>
                            </motion.div>

                            {/* Category Filters */}
                            <div className="flex flex-wrap gap-3 mb-8">
                                {categories.map((category) => (
                                    <motion.button
                                        key={category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`px-4 py-2 font-bold text-xs tracking-wider uppercase transition-all ${selectedCategory === category
                                            ? 'bg-[#ff4655] text-white'
                                            : 'bg-[#1b2733]/50 text-gray-400 hover:bg-[#1b2733] border border-white/10'
                                            }`}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {category}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* FAQ Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-16 items-start">
                            {filteredFAQs.map((faq, index) => (
                                <FAQItem
                                    key={index}
                                    question={faq.question}
                                    answer={faq.answer}
                                    category={faq.category}
                                    delay={index * 0.05}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section 2: Contact Support */}
                <section className="py-24 px-4 md:px-24 bg-gradient-to-b from-[#0f1923] to-[#1b2733]">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-12 text-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center justify-center gap-4 mb-4"
                            >
                                <Mail className="text-[#ff4655]" size={32} />
                                <h2 className="font-header text-5xl md:text-6xl text-white">CONTACT SUPPORT</h2>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                Can't find what you're looking for? Submit a support ticket and our team will get back to you.
                            </motion.p>
                        </div>

                        {/* Contact Form */}
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onSubmit={handleSubmit}
                            className="bg-[#1b2733]/40 border border-white/10 p-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                {/* Name */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-2">
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-[#0f1923] border border-white/20 text-white placeholder-gray-500 focus:border-[#ff4655] focus:outline-none transition-colors"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-[#0f1923] border border-white/20 text-white placeholder-gray-500 focus:border-[#ff4655] focus:outline-none transition-colors"
                                        placeholder="your.email@example.com"
                                    />
                                </div>
                            </div>

                            {/* Category */}
                            <div className="mb-6">
                                <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-2">
                                    Category *
                                </label>
                                <select
                                    required
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#0f1923] border border-white/20 text-white focus:border-[#ff4655] focus:outline-none transition-colors"
                                >
                                    <option value="">Select a category</option>
                                    <option value="Account">Account Issues</option>
                                    <option value="Gameplay">Gameplay Support</option>
                                    <option value="Technical">Technical Problems</option>
                                    <option value="Billing">Billing Questions</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {/* Subject */}
                            <div className="mb-6">
                                <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-2">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#0f1923] border border-white/20 text-white placeholder-gray-500 focus:border-[#ff4655] focus:outline-none transition-colors"
                                    placeholder="Brief description of your issue"
                                />
                            </div>

                            {/* Description */}
                            <div className="mb-6">
                                <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-2">
                                    Description *
                                </label>
                                <textarea
                                    required
                                    rows={6}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#0f1923] border border-white/20 text-white placeholder-gray-500 focus:border-[#ff4655] focus:outline-none transition-colors resize-none"
                                    placeholder="Please provide as much detail as possible..."
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full py-4 bg-[#ff4655] text-white font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-white hover:text-[#ff4655] transition-colors"
                            >
                                <Send size={16} />
                                SUBMIT TICKET
                            </button>
                        </motion.form>
                    </div>
                </section>

                {/* Section 3: Known Issues */}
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
                                <AlertTriangle className="text-[#ff4655]" size={32} />
                                <div className="h-[2px] w-12 bg-[#ff4655]" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-header text-5xl md:text-6xl text-white mb-4"
                            >
                                KNOWN ISSUES
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-400 max-w-2xl mx-auto"
                            >
                                We're actively tracking and working on these issues. Check back for updates.
                            </motion.p>
                        </div>

                        <div className="space-y-4">
                            <IssueCard
                                title="Login Error 43 - Authentication Failed"
                                description="Some players are experiencing login errors with error code 43. Our team is investigating the authentication server issues. As a workaround, try restarting the client and logging in again."
                                status="In Progress"
                                platforms={['PC', 'Console']}
                                lastUpdated="2 hours ago"
                                delay={0}
                            />
                            <IssueCard
                                title="Inconsistent Hit Registration on Haven"
                                description="We've identified hit registration inconsistencies specifically on Haven map. The issue appears to be related to server tickrate on certain angles. A fix is being deployed in the next patch."
                                status="Fixed"
                                platforms={['All Platforms']}
                                lastUpdated="1 day ago"
                                delay={0.1}
                            />
                            <IssueCard
                                title="Voice Chat Cutting Out Mid-Match"
                                description="Several reports of voice chat dropping during competitive matches. We're investigating potential network routing issues and working with our infrastructure team to resolve this."
                                status="Investigating"
                                platforms={['PC', 'Console']}
                                lastUpdated="3 hours ago"
                                delay={0.2}
                            />
                            <IssueCard
                                title="Store Loading Slowly"
                                description="The in-game store may take longer than usual to load. This is due to increased traffic following the new skin bundle release. We're scaling up servers to handle the load."
                                status="In Progress"
                                platforms={['All Platforms']}
                                lastUpdated="5 hours ago"
                                delay={0.3}
                            />
                            <IssueCard
                                title="FPS Drops After Latest Driver Update"
                                description="Some NVIDIA users are experiencing FPS drops after updating to the latest Game Ready driver. We recommend rolling back to driver version 537.13 while we work with NVIDIA on a fix."
                                status="Investigating"
                                platforms={['PC']}
                                lastUpdated="1 day ago"
                                delay={0.4}
                            />
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
