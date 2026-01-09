'use client';

import React from 'react';

const VideoBackground: React.FC = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-100"
                poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect fill='%230f1923' width='1920' height='1080'/%3E%3C/svg%3E"
            >
                {/* Primary source - Your local gaming video */}
                <source
                    src="/assets/video/videoplayback.mp4"
                    type="video/mp4"
                />
                Your browser does not support the video tag.
            </video>

            {/* Gradient overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90 z-[1]" />

            {/* Red accent gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#ff4655]/20 via-transparent to-transparent z-[1]" />

            {/* Animated scanline effect */}
            <div className="absolute inset-0 z-[1] pointer-events-none">
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(0deg,transparent_0%,rgba(255,70,85,0.1)_50%,transparent_100%)] animate-scan" />
            </div>

            {/* Grid overlay for tactical feel */}
            <div className="absolute inset-0 z-[1] pointer-events-none opacity-5">
                <div className="w-full h-full" style={{
                    backgroundImage: 'linear-gradient(rgba(255,70,85,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,70,85,0.3) 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                }} />
            </div>
        </div>
    );
};

export default VideoBackground;
