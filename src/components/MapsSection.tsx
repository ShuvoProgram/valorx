'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import TacticalButton from './TacticalButton';

const maps = [
    {
        name: "ASCENT",
        loc: "ITALY",
        img: "/assets/img/ValorantWallpaper_Ascent_galleryimage.jpg"
    },
    {
        name: "BIND",
        loc: "MOROCCO",
        img: "/assets/img/ValorantWallpaper_Bind_galleryimage.jpg"
    },
    {
        name: "HAVEN",
        loc: "BHUTAN",
        img: "/assets/img/ValorantWallpaper_Haven_galleryimage.jpg"
    }
];

const MapsSection: React.FC = () => {
    return (
        <section className="py-24 bg-[#ece8e1] relative overflow-hidden">
            <div className="absolute right-0 top-0 w-1/2 h-full bg-[#ff4655]/5 cut-corner-bottom-left" />
            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <h2 className="text-6xl font-header text-[#0f1923] leading-[0.85]">
                        GLOBAL <br /> <span className="text-[#ff4655]">BATTLEGROUNDS</span>
                    </h2>
                    <TacticalButton onClick={() => { }}>
                        <span className="text-black">VIEW ALL MAPS</span>
                    </TacticalButton>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                    {maps.map((m, i) => (
                        <div key={i} className="group relative h-[500px] overflow-hidden border-r border-white/20">
                            <img
                                src={m.img}
                                alt={m.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300" />
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <div className="flex items-center gap-2 text-white/80 font-mono text-xs mb-2">
                                    <MapPin size={12} /> {m.loc}
                                </div>
                                <h3 className="text-5xl font-header text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    {m.name}
                                </h3>
                                <div className="h-1 w-0 bg-[#ff4655] group-hover:w-full transition-all duration-500 mt-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MapsSection;
