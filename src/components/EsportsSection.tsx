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
    const [activeIndex, setActiveIndex] = React.useState(0);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % news.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + news.length) % news.length);
    };

    return (
        <section className="py-24 bg-[#0f1923] border-b border-white/10 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-5xl font-header text-white flex items-center gap-3">
                        <div className="bg-[#ff4655] text-white text-lg px-2 py-1 tracking-widest font-sans font-bold rounded-sm">
                            LIVE
                        </div>
                        VCT NEWS
                    </h2>
                    {/* Navigation Buttons - Hidden on Desktop since grid is all visible, Visible on Mobile */}
                    <div className="flex gap-2 md:hidden">
                        <button
                            onClick={prevSlide}
                            className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-[#ff4655] transition-colors"
                        >
                            <ChevronRight className="rotate-180" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-[#ff4655] transition-colors"
                        >
                            <ChevronRight />
                        </button>
                    </div>
                    {/* Desktop Navigation (Optional - visual only if not functional for grid) */}
                    <div className="hidden md:flex gap-2">
                        <div className="w-10 h-10 border border-white/20 flex items-center justify-center text-white opacity-50 cursor-not-allowed">
                            <ChevronRight className="rotate-180" />
                        </div>
                        <div className="w-10 h-10 border border-white/20 flex items-center justify-center text-white opacity-50 cursor-not-allowed">
                            <ChevronRight />
                        </div>
                    </div>
                </div>

                {/* Mobile Carousel View */}
                <div className="block md:hidden relative h-[450px]">
                    {news.map((item, i) => {
                        // Determine position for carousel effect
                        const isCurrent = i === activeIndex;
                        const isNext = i === (activeIndex + 1) % news.length;
                        const isPrev = i === (activeIndex - 1 + news.length) % news.length;

                        let xPosition = '100%';
                        if (isCurrent) xPosition = '0%';
                        if (isPrev) xPosition = '-100%';

                        // Only render current, next and prev for performance if list is long, 
                        // but here list is short (3 items) so we can render all with visibility logic.
                        // Actually, for simple carousel, let's just animate the active one or use absolute positioning

                        return (
                            <div
                                key={i}
                                className={`absolute top-0 left-0 w-full transition-all duration-500 ease-in-out transform ${isCurrent ? 'opacity-100 translate-x-0 z-10' :
                                        'opacity-0 translate-x-full z-0 pointer-events-none'
                                    }`}
                            >
                                <div className="group cursor-pointer">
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
                                    <div className="flex items-center gap-2 text-[#ff4655] text-xs font-bold tracking-widest uppercase">
                                        Read Article <ArrowUpRight size={14} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Desktop Grid View */}
                <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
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
