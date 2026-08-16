"use client";

import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

interface HlsPlayerProps {
    streamUrl: string;
}

export default function HlsPlayer({ streamUrl }: HlsPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        let hls: Hls;

        if (Hls.isSupported()) {
            hls = new Hls({
                // Optimisations pour le mobile et les réseaux lents
                lowLatencyMode: true,
                capLevelToPlayerSize: true,
            });
            hls.loadSource(streamUrl);
            hls.attachMedia(video);
        }
        // Fallback natif pour iOS / Safari qui supportent le HLS par défaut sans hls.js
        else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = streamUrl;
        }

        return () => {
            if (hls) {
                hls.destroy();
            }
        };
    }, [streamUrl]);

    return (
        <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-md">
            <video
                ref={videoRef}
                controls
                playsInline // Crucial pour éviter le mode plein écran forcé sur iOS
                className="absolute top-0 left-0 w-full h-full object-contain"
            />
        </div>
    );
}