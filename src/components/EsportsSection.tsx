'use client';

import React from 'react';
import { ChevronRight, Calendar, ArrowUpRight } from 'lucide-react';

const news = [
    {
        cat: "TOURNAMENT",
        title: "MASTERS TOKYO: GRAND FINALS RECAP",
        date: "2 HOURS AGO",
        img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600"
    },
    {
        cat: "GAME UPDATES",
        title: "PATCH NOTES 8.04: AGENT BALANCING",
        date: "1 DAY AGO",
        img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600"
    },
    {
        cat: "COMMUNITY",
        title: "NEW SKIN BUNDLE: MYSTIC FLAME",
        date: "3 DAYS AGO",
        img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600"
    }
];

const EsportsSection: React.FC = () => {
    return (
        <section className="py-24 bg-[#0f1923] border-b border-white/10">
            <div className="container mx-auto px-8">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-5xl font-header text-white flex items-center gap-3">
                        <div className="bg-[#ff4655] text-white text-lg px-2 py-1 tracking-widest font-sans font-bold rounded-sm">
                            LIVE
                        </div>
                        VCT NEWS
                    </h2>
                    <div className="flex gap-2">
                        <button className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-[#ff4655] transition-colors">
                            <ChevronRight className="rotate-180" />
                        </button>
                        <button className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-[#ff4655] transition-colors">
                            <ChevronRight />
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {news.map((item, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="relative h-64 overflow-hidden mb-4 border border-white/10">
                                <img
                                    src={item.img}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    alt="News"
                                />
                                <div className="absolute top-4 left-4 bg-black/80 text-white text-[10px] font-bold px-2 py-1 uppercase border-l-2 border-[#ff4655]">
                                    {item.cat}
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500 text-xs font-bold mb-2">
                                <Calendar size={12} /> {item.date}
                            </div>
                            <h3 className="text-2xl font-header text-white leading-none mb-4 group-hover:text-[#ff4655] transition-colors">
                                {item.title}
                            </h3>
                            <div className="flex items-center gap-2 text-[#ff4655] text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                                Read Article <ArrowUpRight size={14} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EsportsSection;
