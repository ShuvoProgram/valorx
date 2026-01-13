import { useState } from 'react';

export interface VideoItem {
    id: string;
    title: string;
    thumbnail: string;
    duration: string;
    views: string;
    category: string;
    url: string;
}

export interface WallpaperItem {
    id: string;
    title: string;
    url: string;
    category: 'Agent' | 'Map' | 'Art' | 'Skin';
}

export const useMediaData = () => {
    const videos: VideoItem[] = [
        {
            id: 'e_E9W2vsRbQ',
            title: 'DUELISTS // Official Launch Cinematic',
            thumbnail: 'https://img.youtube.com/vi/e_E9W2vsRbQ/hqdefault.jpg',
            duration: '3:35',
            views: '15M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/e_E9W2vsRbQ?autoplay=1'
        },
        {
            id: 'hhlgphVf-1g',
            title: 'RETAKE // Episode 2 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/hhlgphVf-1g/hqdefault.jpg',
            duration: '4:12',
            views: '12M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/hhlgphVf-1g?autoplay=1'
        },
        {
            id: '-M_r8MKQ3mo',
            title: 'DUALITY // Episode 3 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/-M_r8MKQ3mo/hqdefault.jpg',
            duration: '3:50',
            views: '10M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/-M_r8MKQ3mo?autoplay=1'
        },
        {
            id: '4vAmN0xn9yU',
            title: 'WARM UP // Episode 4 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/4vAmN0xn9yU/hqdefault.jpg',
            duration: '4:05',
            views: '18M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/4vAmN0xn9yU?autoplay=1'
        },
        {
            id: 'FUoqAn5T4h4',
            title: 'SHATTERED // Episode 5 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/FUoqAn5T4h4/hqdefault.jpg',
            duration: '4:20',
            views: '9M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/FUoqAn5T4h4?autoplay=1'
        },
        {
            id: 'dtx8CgjRmqE',
            title: 'REVELATION // Episode 6 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/dtx8CgjRmqE/hqdefault.jpg',
            duration: '3:45',
            views: '11M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/dtx8CgjRmqE?autoplay=1'
        },
        {
            id: 'OyLHi34Qzv4',
            title: 'UNMADE // Episode 7 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/OyLHi34Qzv4/hqdefault.jpg',
            duration: '4:10',
            views: '8M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/OyLHi34Qzv4?autoplay=1'
        },
        {
            id: 'e7VOQ1l20eo',
            title: 'RECKONING // Episode 8 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/e7VOQ1l20eo/hqdefault.jpg',
            duration: '4:00',
            views: '14M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/e7VOQ1l20eo?autoplay=1'
        },
        {
            id: 'PlpqhZiumDM',
            title: 'INCURSION // Episode 9 Cinematic',
            thumbnail: 'https://img.youtube.com/vi/PlpqhZiumDM/hqdefault.jpg',
            duration: '3:55',
            views: '7M',
            category: 'Cinematic',
            url: 'https://www.youtube.com/embed/PlpqhZiumDM?autoplay=1'
        }
    ];

    const wallpapers: WallpaperItem[] = [
        // Maps
        {
            id: 'map-bind',
            title: 'Bind',
            url: '/assets/img/ValorantWallpaper_Bind_galleryimage.jpg',
            category: 'Map'
        },
        {
            id: 'map-haven',
            title: 'Haven',
            url: '/assets/img/ValorantWallpaper_Haven_galleryimage.jpg',
            category: 'Map'
        },
        {
            id: 'map-icebox',
            title: 'Icebox',
            url: '/assets/img/ValorantWallpaper_Icebox_galleryimage.jpg',
            category: 'Map'
        },
        {
            id: 'map-ascent',
            title: 'Ascent',
            url: '/assets/img/ValorantWallpaper_Ascent_galleryimage.jpg',
            category: 'Map'
        },
        {
            id: 'map-ep7',
            title: 'Episode 7',
            url: '/assets/img/Ep_7_Keyart_4k.jpg',
            category: 'Map'
        },
        // Cinematic & Art
        {
            id: 'art-jett-action',
            title: 'Jett Aerial',
            url: '/assets/img/China_CG_Jett_Jump_Full.jpg',
            category: 'Art'
        },
        {
            id: 'art-phoenix-flare',
            title: 'Phoenix Flare',
            url: '/assets/img/China_CG_phxcool_fullres.jpg',
            category: 'Art'
        },
        {
            id: 'art-sage-fire',
            title: 'Sage Battle',
            url: '/assets/img/China_CG_Sagefire_Full.jpg',
            category: 'Art'
        },
        {
            id: 'skin-elderflame',
            title: 'Elderflame',
            url: '/assets/img/Elderflame_Dragon.jpg',
            category: 'Skin'
        },
        {
            id: 'art-launch-crew',
            title: 'Squad',
            url: '/assets/img/Valorant_Launch_KV_424_designpass_F.jpg',
            category: 'Art'
        }
    ];

    return { videos, wallpapers };
};
