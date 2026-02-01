'use client';

import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryContainerProps {
    onComplete: () => void;
}

const StoryContainer: React.FC<StoryContainerProps> = ({ onComplete }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const sketchRef = useRef<HTMLImageElement>(null);
    const lifeRef = useRef<HTMLImageElement>(null);
    const evo1Ref = useRef<HTMLImageElement>(null);
    const evo2Ref = useRef<HTMLImageElement>(null);
    const evo3Ref = useRef<HTMLImageElement>(null);
    const evo4Ref = useRef<HTMLImageElement>(null);
    const flashRef = useRef<HTMLDivElement>(null);
    const scrollIndicatorRef = useRef<HTMLDivElement>(null);
    const hasTriggered = useRef(false);

    // Text refs
    const text1Ref = useRef<HTMLDivElement>(null);
    const text2Ref = useRef<HTMLDivElement>(null);
    const text3Ref = useRef<HTMLDivElement>(null);
    const text4Ref = useRef<HTMLDivElement>(null);
    const text5Ref = useRef<HTMLDivElement>(null);
    const text6Ref = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const container = containerRef.current;
            if (!container) return;

            // Initial states - all hidden
            gsap.set([sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current], {
                opacity: 0,
                scale: 0.9
            });
            gsap.set([text1Ref.current, text2Ref.current, text3Ref.current, text4Ref.current, text5Ref.current, text6Ref.current, titleRef.current], {
                opacity: 0
            });
            gsap.set(flashRef.current, { opacity: 0 });

            // Main timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.5,
                    onUpdate: (self) => {
                        // Hide scroll indicator after user starts scrolling
                        if (self.progress > 0.02 && scrollIndicatorRef.current) {
                            gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.3 });
                        }
                        if (self.progress > 0.98 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // PHASE 1: Sketch - "Born Incomplete" (0% - 18%)
            tl.to(sketchRef.current, { opacity: 1, scale: 1, duration: 0.08 }, 0);
            tl.to(text1Ref.current, { opacity: 1, duration: 0.08 }, 0.02);
            tl.to(text1Ref.current, { opacity: 0, duration: 0.04 }, 0.14);
            tl.to(sketchRef.current, { opacity: 0, scale: 1.1, duration: 0.04 }, 0.16);

            // PHASE 2: Life - "Drawn to Survive" (18% - 36%)
            tl.to(lifeRef.current, { opacity: 1, scale: 1, duration: 0.08 }, 0.20);
            tl.to(text2Ref.current, { opacity: 1, duration: 0.08 }, 0.22);
            tl.to(text2Ref.current, { opacity: 0, duration: 0.04 }, 0.32);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.04 }, 0.34);

            // PHASE 3: Evo 1 - "Something Changed" (36% - 50%)
            tl.to(evo1Ref.current, { opacity: 1, scale: 1, duration: 0.06 }, 0.38);
            tl.to(text3Ref.current, { opacity: 1, duration: 0.06 }, 0.40);
            tl.to(text3Ref.current, { opacity: 0, duration: 0.04 }, 0.48);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02 }, 0.50);

            // PHASE 4: Evo Sequence - "3D Space" (50% - 70%)
            tl.to(evo2Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.52);
            tl.to(text4Ref.current, { opacity: 1, duration: 0.06 }, 0.54);
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.02 }, 0.60);
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.60);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.02 }, 0.66);
            tl.to(evo4Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.66);
            tl.to(text4Ref.current, { opacity: 0, duration: 0.04 }, 0.70);

            // PHASE 5: Between Worlds (70% - 82%)
            tl.to(text5Ref.current, { opacity: 1, duration: 0.06 }, 0.72);
            tl.to(text5Ref.current, { opacity: 0, duration: 0.04 }, 0.80);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.04 }, 0.80);

            // PHASE 6: Still Becoming (82% - 92%)
            tl.to(text6Ref.current, { opacity: 1, duration: 0.06 }, 0.84);
            tl.to(text6Ref.current, { opacity: 0, duration: 0.04 }, 0.92);

            // PHASE 7: Title + Flash (92% - 100%)
            tl.to(titleRef.current, { opacity: 1, scale: 1, duration: 0.04 }, 0.92);
            tl.to(flashRef.current, { opacity: 1, duration: 0.06 }, 0.96);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[900vh] bg-white">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 flex items-center justify-center overflow-hidden">

                {/* Character Images - Center */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel as an early sketch - nervous pencil strokes on paper" className="h-[50vh] w-auto object-contain opacity-0" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel with color - torn jeans and functional claws" className="absolute h-[50vh] w-auto object-contain opacity-0" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel evolving - flat lines gaining volume" className="absolute h-[50vh] w-auto object-contain opacity-0" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel in 3D - standing in digital space" className="absolute h-[50vh] w-auto object-contain opacity-0" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel refined - proportions deliberately uncomfortable" className="absolute h-[50vh] w-auto object-contain opacity-0" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel complete - ready for animation" className="absolute h-[50vh] w-auto object-contain opacity-0" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-medium">Scroll</span>
                    <div className="w-px h-8 bg-gray-300 relative overflow-hidden">
                        <div className="absolute w-full h-4 bg-[#F89AB1] animate-scroll-drop" />
                    </div>
                </div>

                {/* Text 1: Born Incomplete */}
                <div ref={text1Ref} className="absolute inset-0 flex flex-col justify-between p-12 pointer-events-none opacity-0">
                    <div className="max-w-xl">
                        <h2 className="font-display text-[5vw] leading-none tracking-tight text-[#F89AB1] mb-4">
                            BORN INCOMPLETE
                        </h2>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-md">
                            At first, he existed only as lines on paper — sharp, nervous strokes drawn late, when ideas refuse to sleep. Long arms, oversized shoes, a body slightly hunched forward as if the world was already too heavy.
                        </p>
                    </div>
                </div>

                {/* Text 2: Drawn to Survive */}
                <div ref={text2Ref} className="absolute inset-0 flex flex-col justify-end items-end p-12 pointer-events-none opacity-0">
                    <div className="text-right max-w-md">
                        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">NOT CUTE</p>
                        <h2 className="font-display text-[4vw] leading-none text-[#3FAE9B] mb-4">
                            DRAWN TO SURVIVE
                        </h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            The torn jeans tell a story of friction: streets, mistakes, movement. His claws are too long, not decorative, but functional. A character shaped by contact with reality.
                        </p>
                    </div>
                </div>

                {/* Text 3: Volume */}
                <div ref={text3Ref} className="absolute inset-0 flex items-end justify-center pb-20 pointer-events-none opacity-0">
                    <div className="text-center">
                        <p className="text-xs uppercase tracking-[0.5em] text-[#7A4A7E] mb-4">THEN SOMETHING CHANGED</p>
                        <h2 className="font-display text-[6vw] leading-none text-[#F89AB1]">VOLUME</h2>
                        <p className="text-sm text-gray-400 mt-4">Flat lines gained weight. Shadows became fur. Emotion became anatomy.</p>
                    </div>
                </div>

                {/* Text 4: 3D Space */}
                <div ref={text4Ref} className="absolute inset-0 flex justify-between items-start p-12 pointer-events-none opacity-0">
                    <div className="font-display text-[12vw] text-[#3FAE9B] opacity-20 leading-none">3D</div>
                    <div className="max-w-xs text-right pt-8">
                        <h3 className="text-xl font-bold text-[#7A4A7E] mb-2">FINALLY STOOD</h3>
                        <p className="text-sm text-gray-500">
                            No longer trapped by the page. His proportions stayed uncomfortable on purpose: too much arm, too much ear, shoes a little too big.
                        </p>
                    </div>
                </div>

                {/* Text 5: Between Worlds */}
                <div ref={text5Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 bg-white/90">
                    <p className="text-sm text-gray-400 mb-8">Keel exists between worlds</p>
                    <div className="space-y-4 text-center">
                        <h3 className="font-display text-[4vw] text-[#F89AB1]">ANIMAL & HUMAN</h3>
                        <h3 className="font-display text-[4vw] text-[#3FAE9B]">INSTINCT & THOUGHT</h3>
                        <h3 className="font-display text-[4vw] text-[#7A4A7E]">ART & TECHNOLOGY</h3>
                    </div>
                </div>

                {/* Text 6: Still Becoming */}
                <div ref={text6Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0">
                    <div className="text-center max-w-lg">
                        <p className="text-sm italic text-gray-400 mb-6">
                            "He is not a mascot. He is not a hero. He is not finished."
                        </p>
                        <p className="text-gray-500 leading-relaxed">
                            He is a character in transition — born from a sketch, shaped by digital space, and moving forward one frame at a time.
                        </p>
                        <p className="mt-8 text-xs uppercase tracking-[0.5em] text-[#7A4A7E] font-medium">
                            And like his creator, Keel is still becoming.
                        </p>
                    </div>
                </div>

                {/* Title */}
                <div ref={titleRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0">
                    <h1 className="font-display text-[20vw] text-[#F89AB1] leading-none tracking-tighter">KEEL</h1>
                    <p className="text-xs uppercase tracking-[1em] text-gray-400 mt-4">LINE TO LIFE</p>
                </div>

                {/* Flash */}
                <div ref={flashRef} className="absolute inset-0 bg-white opacity-0 pointer-events-none" />
            </div>
        </div>
    );
};

export default StoryContainer;
