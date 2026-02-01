import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
    onLoadComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadComplete }) => {
    const [progress, setProgress] = useState(0);
    const logoRef = useRef<HTMLImageElement>(null);
    const progressContainerRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const assets = [
            '/story/sketch.png',
            '/story/life.png',
            '/story/evo_1.png',
            '/story/evo_2.png',
            '/story/evo_3.png',
            '/story/evo_4.png',
            '/logo.png'
        ];

        let loaded = 0;
        const total = assets.length;

        const loadAsset = (url: string) => {
            return new Promise<void>((resolve) => {
                const img = new Image();
                img.src = url;
                img.onload = () => {
                    loaded++;
                    setProgress(Math.round((loaded / total) * 100));
                    resolve();
                };
                img.onerror = () => {
                    loaded++;
                    setProgress(Math.round((loaded / total) * 100));
                    resolve();
                };
            });
        };

        Promise.all(assets.map(loadAsset)).then(() => {
            // Small delay for visual polish
            setTimeout(() => {
                if (logoRef.current && progressContainerRef.current && containerRef.current) {

                    // Get logo's current center position
                    const logoRect = logoRef.current.getBoundingClientRect();
                    const logoCenterY = logoRect.top + logoRect.height / 2;

                    // Final logo position: top-0 + p-6 (24px) + half of h-16 (32px) = 56px from top
                    const finalCenterY = 24 + 32; // 56px

                    // Calculate movement needed
                    const moveY = finalCenterY - logoCenterY;

                    // Scale ratio: from h-24 (96px) to h-16 (64px) = 64/96 = 0.667
                    const finalScale = 64 / 96;

                    const tl = gsap.timeline({
                        onComplete: () => {
                            onLoadComplete();
                        }
                    });

                    // 1. Fade out progress bar first
                    tl.to(progressContainerRef.current, {
                        opacity: 0,
                        y: 10,
                        duration: 0.3,
                        ease: 'power2.in'
                    }, 0);

                    // 2. Move and shrink logo smoothly
                    tl.to(logoRef.current, {
                        y: moveY,
                        scale: finalScale,
                        opacity: 0.8, // Match final opacity
                        duration: 0.8,
                        ease: 'power2.inOut'
                    }, 0.2);

                    // 3. Fade out the white background (logo stays visible briefly)
                    tl.to(containerRef.current, {
                        backgroundColor: 'transparent',
                        duration: 0.4,
                        ease: 'power2.out'
                    }, 0.7);

                    // 4. Finally hide the container
                    tl.set(containerRef.current, {
                        opacity: 0,
                        pointerEvents: 'none'
                    }, 1.1);
                }
            }, 400);
        });
    }, [onLoadComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
        >
            {/* Logo - Centered, will animate to top */}
            <img
                ref={logoRef}
                src="/logo.png"
                alt="AIOOOKI"
                className="h-24 w-auto"
                style={{ transformOrigin: 'center center' }}
            />

            {/* Progress Container */}
            <div ref={progressContainerRef} className="mt-8 flex flex-col items-center gap-3">
                {/* Progress Bar */}
                <div className="w-40 h-[2px] bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#F89AB1] transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Progress Text */}
                <p className="text-[10px] text-gray-300 tracking-[0.3em] uppercase font-medium">
                    {progress < 100 ? `LOADING` : `READY`}
                </p>
            </div>
        </div>
    );
};

export default LoadingScreen;
