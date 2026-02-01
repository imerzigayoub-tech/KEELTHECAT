import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
    onLoadComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadComplete }) => {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);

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
            // Add small delay for visual polish
            setTimeout(() => {
                setFadeOut(true);
                setTimeout(() => {
                    onLoadComplete();
                }, 800);
            }, 500);
        });
    }, [onLoadComplete]);

    return (
        <div
            className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-opacity duration-700 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
        >
            <div className="flex flex-col items-center gap-8">
                {/* Logo */}
                <img src="/logo.png" alt="Logo" className="h-16 w-auto animate-pulse" />

                {/* Progress Bar */}
                <div className="w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#F89AB1] transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Progress Text */}
                <p className="text-xs text-gray-400 tracking-[0.5em] uppercase">
                    {progress}%
                </p>
            </div>
        </div>
    );
};

export default LoadingScreen;
