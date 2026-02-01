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
    const hasTriggered = useRef(false);

    // Image refs
    const sketchRef = useRef<HTMLImageElement>(null);
    const lifeRef = useRef<HTMLImageElement>(null);
    const evo1Ref = useRef<HTMLImageElement>(null);
    const evo2Ref = useRef<HTMLImageElement>(null);
    const evo3Ref = useRef<HTMLImageElement>(null);
    const evo4Ref = useRef<HTMLImageElement>(null);
    const flashRef = useRef<HTMLDivElement>(null);
    const scrollIndicatorRef = useRef<HTMLDivElement>(null);

    // Text phase refs
    const phase1Ref = useRef<HTMLDivElement>(null);
    const phase2Ref = useRef<HTMLDivElement>(null);
    const phase3Ref = useRef<HTMLDivElement>(null);
    const phase4Ref = useRef<HTMLDivElement>(null);
    const phase5Ref = useRef<HTMLDivElement>(null);
    const phase6Ref = useRef<HTMLDivElement>(null);
    const phase7Ref = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const container = containerRef.current;
            if (!container) return;

            const allImages = [sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current];
            const allPhases = [phase1Ref.current, phase2Ref.current, phase3Ref.current, phase4Ref.current, phase5Ref.current, phase6Ref.current, phase7Ref.current, titleRef.current];

            // Initial states
            gsap.set(allImages, { opacity: 0, scale: 0.97 });
            gsap.set(allPhases, { opacity: 0 });
            gsap.set(flashRef.current, { opacity: 0 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 2,
                    onUpdate: (self) => {
                        if (self.progress > 0.01 && scrollIndicatorRef.current) {
                            gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.3 });
                        }
                        if (self.progress > 0.98 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ========================================
            // PHASE 1: BORN INCOMPLETE (0 - 0.11)
            // ========================================
            tl.to(sketchRef.current, { opacity: 1, scale: 1, duration: 0.04 }, 0);
            tl.to(phase1Ref.current, { opacity: 1, duration: 0.03 }, 0.02);
            tl.to(phase1Ref.current, { opacity: 0, duration: 0.02 }, 0.09);
            tl.to(sketchRef.current, { opacity: 0, duration: 0.02 }, 0.10);

            // ========================================
            // PHASE 2: DRAWN TO SURVIVE (0.13 - 0.24)
            // ========================================
            tl.to(lifeRef.current, { opacity: 1, scale: 1, duration: 0.04 }, 0.13);
            tl.to(phase2Ref.current, { opacity: 1, duration: 0.03 }, 0.15);
            tl.to(phase2Ref.current, { opacity: 0, duration: 0.02 }, 0.22);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.02 }, 0.23);

            // ========================================
            // PHASE 3: SOMETHING CHANGED (0.26 - 0.37)
            // ========================================
            tl.to(evo1Ref.current, { opacity: 1, scale: 1, duration: 0.04 }, 0.26);
            tl.to(phase3Ref.current, { opacity: 1, duration: 0.03 }, 0.28);
            tl.to(phase3Ref.current, { opacity: 0, duration: 0.02 }, 0.35);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02 }, 0.36);

            // ========================================
            // PHASE 4: VOLUME (0.39 - 0.52)
            // ========================================
            tl.to(evo2Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.39);
            tl.to(phase4Ref.current, { opacity: 1, duration: 0.03 }, 0.41);
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.02 }, 0.46);
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.46);
            tl.to(phase4Ref.current, { opacity: 0, duration: 0.02 }, 0.50);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.02 }, 0.51);

            // ========================================
            // PHASE 5: 3D SPACE (0.54 - 0.65)
            // ========================================
            tl.to(evo4Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.54);
            tl.to(phase5Ref.current, { opacity: 1, duration: 0.03 }, 0.56);
            tl.to(phase5Ref.current, { opacity: 0, duration: 0.02 }, 0.63);

            // ========================================
            // PHASE 6: BETWEEN WORLDS (0.67 - 0.78)
            // ========================================
            tl.to(phase6Ref.current, { opacity: 1, duration: 0.03 }, 0.67);
            tl.to(phase6Ref.current, { opacity: 0, duration: 0.02 }, 0.76);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.02 }, 0.77);

            // ========================================
            // PHASE 7: STILL BECOMING (0.80 - 0.90)
            // ========================================
            tl.to(phase7Ref.current, { opacity: 1, duration: 0.03 }, 0.80);
            tl.to(phase7Ref.current, { opacity: 0, duration: 0.02 }, 0.89);

            // ========================================
            // FINALE (0.92 - 1.0)
            // ========================================
            tl.to(titleRef.current, { opacity: 1, duration: 0.03 }, 0.92);
            tl.to(flashRef.current, { opacity: 1, duration: 0.06 }, 0.96);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[1600vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === CHARACTER ZONE (Center, protected) === */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch" className="h-[60vh] w-auto object-contain" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel colored" className="absolute h-[60vh] w-auto object-contain" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel evolving" className="absolute h-[60vh] w-auto object-contain" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D v1" className="absolute h-[60vh] w-auto object-contain" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel 3D v2" className="absolute h-[60vh] w-auto object-contain" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel 3D final" className="absolute h-[60vh] w-auto object-contain" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-40">
                    <div className="w-[1px] h-10 bg-gray-300 relative overflow-hidden">
                        <div className="absolute w-full h-5 bg-[#F89AB1] animate-scroll-drop" />
                    </div>
                    <span className="text-[8px] uppercase tracking-[0.4em] text-gray-400">Scroll</span>
                </div>

                {/* === PHASE 1: Top bar === */}
                <div ref={phase1Ref} className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
                    <div className="bg-gradient-to-b from-white via-white/95 to-transparent pt-24 pb-20 px-8">
                        <div className="max-w-5xl mx-auto text-center">
                            <p className="text-[9px] uppercase tracking-[0.6em] text-gray-400 mb-3">From Line to Life</p>
                            <h2 className="font-display text-[8vw] md:text-[6vw] leading-none text-[#F89AB1]">
                                BORN INCOMPLETE
                            </h2>
                            <p className="mt-4 text-sm md:text-base text-gray-500 font-light max-w-md mx-auto">
                                At first, he existed only as lines on paper — sharp, nervous strokes drawn late.
                            </p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 2: Bottom bar === */}
                <div ref={phase2Ref} className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
                    <div className="bg-gradient-to-t from-white via-white/95 to-transparent pb-16 pt-16 px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <p className="text-[9px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-2">Not Cute</p>
                            <h2 className="font-display text-[7vw] md:text-[5vw] leading-none text-[#3FAE9B]">
                                DRAWN TO SURVIVE
                            </h2>
                            <p className="mt-3 text-sm text-gray-500 font-light max-w-sm mx-auto">
                                The torn jeans tell a story of friction. His claws are functional, not decorative.
                            </p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 3: Left side === */}
                <div ref={phase3Ref} className="absolute left-0 top-0 bottom-0 w-[35%] z-20 pointer-events-none flex items-center">
                    <div className="bg-gradient-to-r from-white via-white/90 to-transparent pl-8 pr-16 py-12 w-full">
                        <p className="text-[9px] uppercase tracking-[0.5em] text-gray-400 mb-3">Then</p>
                        <h2 className="font-display text-[5vw] md:text-[4vw] leading-none text-[#F89AB1] mb-2">
                            SOMETHING
                        </h2>
                        <h2 className="font-display text-[5vw] md:text-[4vw] leading-none text-[#3FAE9B]">
                            CHANGED
                        </h2>
                    </div>
                </div>

                {/* === PHASE 4: Right side === */}
                <div ref={phase4Ref} className="absolute right-0 top-0 bottom-0 w-[38%] z-20 pointer-events-none flex items-center justify-end">
                    <div className="bg-gradient-to-l from-white via-white/90 to-transparent pr-8 pl-16 py-12 text-right">
                        <p className="text-[9px] uppercase tracking-[0.4em] text-[#7A4A7E] mb-4">Translated into Volume</p>
                        <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                            Flat lines gained weight.
                        </p>
                        <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                            Shadows became fur.
                        </p>
                        <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                            Emotion became anatomy.
                        </p>
                    </div>
                </div>

                {/* === PHASE 5: Top bar with 3D context === */}
                <div ref={phase5Ref} className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
                    <div className="bg-gradient-to-b from-white via-white/95 to-transparent pt-20 pb-24 px-8">
                        <div className="max-w-4xl mx-auto flex items-end justify-between">
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.5em] text-gray-400 mb-2">Finally</p>
                                <h2 className="font-display text-[9vw] md:text-[7vw] leading-none text-[#3FAE9B]">
                                    3D
                                </h2>
                            </div>
                            <p className="text-sm text-gray-500 font-light max-w-xs text-right pb-2">
                                No longer trapped by the page. His proportions stayed uncomfortable — on purpose.
                            </p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 6: Full overlay (semi-transparent) === */}
                <div ref={phase6Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center bg-white/85">
                    <div className="text-center">
                        <p className="text-[9px] uppercase tracking-[0.6em] text-gray-400 mb-8">Keel Exists Between</p>
                        <div className="space-y-1">
                            <h3 className="font-display text-[5vw] md:text-[3.5vw] text-[#F89AB1]">ANIMAL & HUMAN</h3>
                            <h3 className="font-display text-[5vw] md:text-[3.5vw] text-[#3FAE9B]">INSTINCT & THOUGHT</h3>
                            <h3 className="font-display text-[5vw] md:text-[3.5vw] text-[#7A4A7E]">ART & TECHNOLOGY</h3>
                        </div>
                    </div>
                </div>

                {/* === PHASE 7: Bottom manifesto === */}
                <div ref={phase7Ref} className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
                    <div className="bg-gradient-to-t from-white via-white to-transparent pb-12 pt-20 px-8">
                        <div className="max-w-2xl mx-auto text-center">
                            <p className="text-base md:text-lg text-gray-400 font-light italic mb-6">
                                "He is not a mascot. He is not a hero. He is not finished."
                            </p>
                            <p className="text-sm text-gray-500 font-light mb-6">
                                A character in transition — born from a sketch, shaped by digital space,<br />moving forward one frame at a time.
                            </p>
                            <p className="text-[9px] uppercase tracking-[0.5em] text-[#F89AB1] font-semibold">
                                And like his creator, Keel is still becoming.
                            </p>
                        </div>
                    </div>
                </div>

                {/* === FINALE: Full center === */}
                <div ref={titleRef} className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center bg-white">
                    <h1 className="font-display text-[25vw] md:text-[20vw] text-[#F89AB1] leading-none tracking-tight">
                        KEEL
                    </h1>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[1.5em] text-gray-400 mt-4">
                        Line to Life
                    </p>
                </div>

                {/* Flash */}
                <div ref={flashRef} className="absolute inset-0 bg-white pointer-events-none z-40" />
            </div>
        </div>
    );
};

export default StoryContainer;
