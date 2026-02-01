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

            // Get all elements
            const allImages = [sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current];
            const allPhases = [phase1Ref.current, phase2Ref.current, phase3Ref.current, phase4Ref.current, phase5Ref.current, phase6Ref.current, phase7Ref.current, titleRef.current];

            // Initial states - everything hidden
            gsap.set(allImages, { opacity: 0, scale: 0.95 });
            gsap.set(allPhases, { opacity: 0, y: 30 });
            gsap.set(flashRef.current, { opacity: 0 });

            // Main timeline - using longer scroll for smoother experience
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 2, // Smoother scrub
                    onUpdate: (self) => {
                        // Hide scroll indicator
                        if (self.progress > 0.01 && scrollIndicatorRef.current) {
                            gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.5 });
                        }
                        // Trigger completion
                        if (self.progress > 0.98 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ========================================
            // PHASE 1: BORN INCOMPLETE (0% - 12%)
            // ========================================
            tl.to(sketchRef.current, { opacity: 1, scale: 1, duration: 0.04, ease: 'power2.out' }, 0);
            tl.to(phase1Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.01);
            // Hold...
            tl.to(phase1Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.10);
            tl.to(sketchRef.current, { opacity: 0, scale: 1.02, duration: 0.02, ease: 'power2.in' }, 0.11);

            // ========================================
            // PHASE 2: DRAWN TO SURVIVE (14% - 26%)
            // ========================================
            tl.to(lifeRef.current, { opacity: 1, scale: 1, duration: 0.04, ease: 'power2.out' }, 0.14);
            tl.to(phase2Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.15);
            // Hold...
            tl.to(phase2Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.24);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.02, ease: 'power2.in' }, 0.25);

            // ========================================
            // PHASE 3: SOMETHING CHANGED (28% - 40%)
            // ========================================
            tl.to(evo1Ref.current, { opacity: 1, scale: 1, duration: 0.04, ease: 'power2.out' }, 0.28);
            tl.to(phase3Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.29);
            // Hold...
            tl.to(phase3Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.38);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02, ease: 'power2.in' }, 0.39);

            // ========================================
            // PHASE 4: 3D EVOLUTION (42% - 56%)
            // ========================================
            tl.to(evo2Ref.current, { opacity: 1, scale: 1, duration: 0.03, ease: 'power2.out' }, 0.42);
            tl.to(phase4Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.43);
            // Evolution sequence
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.02 }, 0.48);
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.48);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.02 }, 0.52);
            tl.to(evo4Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.52);
            // Hold with evo4...
            tl.to(phase4Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.55);

            // ========================================
            // PHASE 5: BETWEEN WORLDS (58% - 70%)
            // ========================================
            tl.to(phase5Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.58);
            // Hold with evo4 still visible...
            tl.to(phase5Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.68);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.02, ease: 'power2.in' }, 0.69);

            // ========================================
            // PHASE 6: TERRITORY (72% - 82%)
            // ========================================
            tl.to(phase6Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.72);
            // Hold...
            tl.to(phase6Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.81);

            // ========================================
            // PHASE 7: STILL BECOMING (84% - 92%)
            // ========================================
            tl.to(phase7Ref.current, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.84);
            // Hold...
            tl.to(phase7Ref.current, { opacity: 0, y: -20, duration: 0.02, ease: 'power2.in' }, 0.91);

            // ========================================
            // FINALE: KEEL TITLE (93% - 100%)
            // ========================================
            tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.03, ease: 'power2.out' }, 0.93);
            tl.to(flashRef.current, { opacity: 1, duration: 0.05, ease: 'power2.in' }, 0.97);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[1400vh] bg-white">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 flex items-center justify-center overflow-hidden">

                {/* Character Images - Always centered */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch" className="h-[55vh] w-auto object-contain" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel colored" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel evolving" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D step 1" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel 3D step 2" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel 3D final" className="absolute h-[55vh] w-auto object-contain" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30">
                    <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gray-300 to-gray-400 relative overflow-hidden">
                        <div className="absolute w-full h-6 bg-[#F89AB1] animate-scroll-drop" />
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.5em] text-gray-400 font-medium">Scroll</span>
                </div>

                {/* === PHASE 1: BORN INCOMPLETE === */}
                <div ref={phase1Ref} className="absolute inset-0 flex items-start justify-start p-12 md:p-16 pt-28 md:pt-32 pointer-events-none z-10">
                    <div className="max-w-xl">
                        <p className="text-[10px] uppercase tracking-[0.5em] text-gray-400 mb-4">From Line to Life</p>
                        <h2 className="font-display text-[7vw] md:text-[5vw] leading-[0.9] text-[#F89AB1] mb-6">
                            BORN INCOMPLETE
                        </h2>
                        <p className="text-base md:text-lg text-gray-500 leading-relaxed font-light max-w-md">
                            At first, he existed only as lines on paper — sharp, nervous strokes drawn late, when ideas refuse to sleep.
                        </p>
                    </div>
                </div>

                {/* === PHASE 2: DRAWN TO SURVIVE === */}
                <div ref={phase2Ref} className="absolute inset-0 flex items-end justify-end p-12 md:p-16 pb-28 md:pb-32 pointer-events-none z-10">
                    <div className="max-w-md text-right">
                        <p className="text-[10px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-3">Not Cute</p>
                        <h2 className="font-display text-[6vw] md:text-[4vw] leading-[0.9] text-[#3FAE9B] mb-5">
                            DRAWN TO SURVIVE
                        </h2>
                        <p className="text-base md:text-lg text-gray-500 leading-relaxed font-light">
                            The torn jeans tell a story of friction. His claws are too long, not decorative, but functional.
                        </p>
                    </div>
                </div>

                {/* === PHASE 3: SOMETHING CHANGED === */}
                <div ref={phase3Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
                    <p className="text-[10px] uppercase tracking-[0.6em] text-gray-400 mb-6">Then</p>
                    <h2 className="font-display text-[10vw] md:text-[8vw] leading-none text-[#F89AB1] text-center">
                        SOMETHING
                    </h2>
                    <h2 className="font-display text-[10vw] md:text-[8vw] leading-none text-[#3FAE9B] text-center -mt-1">
                        CHANGED
                    </h2>
                </div>

                {/* === PHASE 4: 3D EVOLUTION === */}
                <div ref={phase4Ref} className="absolute inset-0 pointer-events-none z-10">
                    {/* Giant BG text */}
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                        <span className="font-display text-[45vw] text-gray-100/80 leading-none select-none">3D</span>
                    </div>
                    {/* Content */}
                    <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 max-w-sm text-right">
                        <p className="text-[10px] uppercase tracking-[0.4em] text-[#7A4A7E] mb-4">Translated into Volume</p>
                        <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light mb-2">Flat lines gained weight.</p>
                        <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light mb-2">Shadows became fur.</p>
                        <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">Emotion became anatomy.</p>
                    </div>
                </div>

                {/* === PHASE 5: BETWEEN WORLDS === */}
                <div ref={phase5Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 bg-white/90">
                    <p className="text-[10px] uppercase tracking-[0.6em] text-gray-400 mb-10">Keel Exists Between</p>
                    <div className="space-y-3 text-center">
                        <h3 className="font-display text-[5vw] md:text-[3.5vw] text-[#F89AB1]">ANIMAL & HUMAN</h3>
                        <h3 className="font-display text-[5vw] md:text-[3.5vw] text-[#3FAE9B]">INSTINCT & THOUGHT</h3>
                        <h3 className="font-display text-[5vw] md:text-[3.5vw] text-[#7A4A7E]">ART & TECHNOLOGY</h3>
                    </div>
                </div>

                {/* === PHASE 6: TERRITORY === */}
                <div ref={phase6Ref} className="absolute inset-0 flex items-center justify-start p-12 md:p-16 pointer-events-none z-10">
                    <div className="max-w-xl">
                        <h2 className="font-display text-[5vw] md:text-[3.5vw] leading-[1.1] text-[#3FAE9B] mb-8">
                            THIS IS KEEL'S<br />FIRST TERRITORY
                        </h2>
                        <div className="space-y-3 text-base md:text-lg text-gray-500 font-light">
                            <p>A place where he can exist without explanation.</p>
                            <p>Where motion replaces justification.</p>
                            <p>Where the journey matters more than the final pose.</p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 7: STILL BECOMING === */}
                <div ref={phase7Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
                    <div className="text-center max-w-lg px-8">
                        <p className="text-lg md:text-xl text-gray-400 font-light italic leading-relaxed mb-8">
                            "He is not a mascot. He is not a hero. He is not finished."
                        </p>
                        <p className="text-base md:text-lg text-gray-500 leading-relaxed mb-10">
                            A character in transition — born from a sketch, shaped by digital space, moving forward one frame at a time.
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.5em] text-[#F89AB1] font-bold">
                            And like his creator, Keel is still becoming.
                        </p>
                    </div>
                </div>

                {/* === FINAL TITLE === */}
                <div ref={titleRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
                    <h1 className="font-display text-[22vw] md:text-[18vw] text-[#F89AB1] leading-none tracking-tighter">KEEL</h1>
                    <p className="text-[10px] md:text-xs uppercase tracking-[1.5em] text-gray-400 mt-4">Line to Life</p>
                </div>

                {/* Flash Transition */}
                <div ref={flashRef} className="absolute inset-0 bg-white pointer-events-none z-30" />
            </div>
        </div>
    );
};

export default StoryContainer;
