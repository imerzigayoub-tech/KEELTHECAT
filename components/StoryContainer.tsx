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

    // Text refs for each phase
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

            // Initial states
            gsap.set([sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current], { opacity: 0, scale: 0.95 });
            gsap.set([phase1Ref.current, phase2Ref.current, phase3Ref.current, phase4Ref.current, phase5Ref.current, phase6Ref.current, phase7Ref.current, titleRef.current], { opacity: 0 });
            gsap.set(flashRef.current, { opacity: 0 });

            // Animate words within phases
            const animateWordsIn = (element: HTMLElement | null, stagger = 0.03) => {
                if (!element) return;
                const words = element.querySelectorAll('.word');
                return gsap.fromTo(words,
                    { opacity: 0, y: 40, rotateX: -20 },
                    { opacity: 1, y: 0, rotateX: 0, stagger, duration: 0.6, ease: 'power3.out' }
                );
            };

            const animateWordsOut = (element: HTMLElement | null) => {
                if (!element) return;
                const words = element.querySelectorAll('.word');
                return gsap.to(words, { opacity: 0, y: -20, stagger: 0.02, duration: 0.3, ease: 'power2.in' });
            };

            // Main timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1,
                    onUpdate: (self) => {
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

            // === PHASE 1: BORN INCOMPLETE (0% - 14%) ===
            tl.to(sketchRef.current, { opacity: 1, scale: 1, duration: 0.06 }, 0);
            tl.to(phase1Ref.current, { opacity: 1, duration: 0.02 }, 0.01);
            tl.add(() => animateWordsIn(phase1Ref.current), 0.02);
            tl.add(() => animateWordsOut(phase1Ref.current), 0.11);
            tl.to(phase1Ref.current, { opacity: 0, duration: 0.02 }, 0.13);
            tl.to(sketchRef.current, { opacity: 0, scale: 1.05, duration: 0.02 }, 0.13);

            // === PHASE 2: DRAWN TO SURVIVE (14% - 28%) ===
            tl.to(lifeRef.current, { opacity: 1, scale: 1, duration: 0.06 }, 0.15);
            tl.to(phase2Ref.current, { opacity: 1, duration: 0.02 }, 0.16);
            tl.add(() => animateWordsIn(phase2Ref.current), 0.17);
            tl.add(() => animateWordsOut(phase2Ref.current), 0.25);
            tl.to(phase2Ref.current, { opacity: 0, duration: 0.02 }, 0.27);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.02 }, 0.27);

            // === PHASE 3: SOMETHING CHANGED (28% - 40%) ===
            tl.to(evo1Ref.current, { opacity: 1, scale: 1, duration: 0.05 }, 0.29);
            tl.to(phase3Ref.current, { opacity: 1, duration: 0.02 }, 0.30);
            tl.add(() => animateWordsIn(phase3Ref.current, 0.05), 0.31);
            tl.add(() => animateWordsOut(phase3Ref.current), 0.38);
            tl.to(phase3Ref.current, { opacity: 0, duration: 0.02 }, 0.39);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02 }, 0.39);

            // === PHASE 4: 3D EVOLUTION (40% - 55%) ===
            tl.to(evo2Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.41);
            tl.to(phase4Ref.current, { opacity: 1, duration: 0.02 }, 0.42);
            tl.add(() => animateWordsIn(phase4Ref.current), 0.43);
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.02 }, 0.48);
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.48);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.02 }, 0.52);
            tl.to(evo4Ref.current, { opacity: 1, scale: 1, duration: 0.02 }, 0.52);
            tl.add(() => animateWordsOut(phase4Ref.current), 0.53);
            tl.to(phase4Ref.current, { opacity: 0, duration: 0.02 }, 0.55);

            // === PHASE 5: BETWEEN WORLDS (55% - 70%) ===
            tl.to(phase5Ref.current, { opacity: 1, duration: 0.03 }, 0.56);
            tl.add(() => animateWordsIn(phase5Ref.current, 0.08), 0.57);
            tl.add(() => animateWordsOut(phase5Ref.current), 0.67);
            tl.to(phase5Ref.current, { opacity: 0, duration: 0.02 }, 0.69);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.02 }, 0.69);

            // === PHASE 6: TERRITORY (70% - 82%) ===
            tl.to(phase6Ref.current, { opacity: 1, duration: 0.03 }, 0.71);
            tl.add(() => animateWordsIn(phase6Ref.current, 0.04), 0.72);
            tl.add(() => animateWordsOut(phase6Ref.current), 0.80);
            tl.to(phase6Ref.current, { opacity: 0, duration: 0.02 }, 0.81);

            // === PHASE 7: STILL BECOMING (82% - 92%) ===
            tl.to(phase7Ref.current, { opacity: 1, duration: 0.03 }, 0.83);
            tl.add(() => animateWordsIn(phase7Ref.current, 0.06), 0.84);
            tl.add(() => animateWordsOut(phase7Ref.current), 0.90);
            tl.to(phase7Ref.current, { opacity: 0, duration: 0.02 }, 0.91);

            // === FINAL: TITLE (92% - 100%) ===
            tl.to(titleRef.current, { opacity: 1, duration: 0.04 }, 0.92);
            tl.to(flashRef.current, { opacity: 1, duration: 0.06 }, 0.97);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    // Helper to wrap text in word spans
    const wrapWords = (text: string, className = '') => {
        return text.split(' ').map((word, i) => (
            <span key={i} className={`word inline-block ${className}`} style={{ perspective: '1000px' }}>
                {word}&nbsp;
            </span>
        ));
    };

    return (
        <div ref={containerRef} className="relative w-full h-[1200vh] bg-white">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 flex items-center justify-center overflow-hidden">

                {/* Character Images */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch" className="h-[55vh] w-auto object-contain opacity-0" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel with color" className="absolute h-[55vh] w-auto object-contain opacity-0" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel evolving" className="absolute h-[55vh] w-auto object-contain opacity-0" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D" className="absolute h-[55vh] w-auto object-contain opacity-0" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel refined" className="absolute h-[55vh] w-auto object-contain opacity-0" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel final" className="absolute h-[55vh] w-auto object-contain opacity-0" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30">
                    <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gray-300 to-gray-400 relative overflow-hidden">
                        <div className="absolute w-full h-6 bg-[#F89AB1] animate-scroll-drop" />
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.5em] text-gray-400 font-medium">Scroll</span>
                </div>

                {/* === PHASE 1: BORN INCOMPLETE === */}
                <div ref={phase1Ref} className="absolute inset-0 flex items-start justify-start p-16 pt-32 pointer-events-none opacity-0 z-10">
                    <div className="max-w-2xl">
                        <p className="text-[11px] uppercase tracking-[0.5em] text-gray-400 mb-6 word">{wrapWords('FROM LINE TO LIFE')}</p>
                        <h2 className="font-display text-[8vw] md:text-[6vw] leading-[0.9] text-[#F89AB1] mb-8">
                            {wrapWords('BORN INCOMPLETE')}
                        </h2>
                        <p className="text-[1.1rem] md:text-[1.3rem] text-gray-500 leading-relaxed font-light">
                            {wrapWords('At first, he existed only as lines on paper — sharp, nervous strokes drawn late, when ideas refuse to sleep.')}
                        </p>
                    </div>
                </div>

                {/* === PHASE 2: DRAWN TO SURVIVE === */}
                <div ref={phase2Ref} className="absolute inset-0 flex items-end justify-end p-16 pb-32 pointer-events-none opacity-0 z-10">
                    <div className="max-w-xl text-right">
                        <p className="text-[11px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-4">
                            {wrapWords('NOT CUTE')}
                        </p>
                        <h2 className="font-display text-[7vw] md:text-[5vw] leading-[0.9] text-[#3FAE9B] mb-6">
                            {wrapWords('DRAWN TO SURVIVE')}
                        </h2>
                        <p className="text-[1rem] md:text-[1.2rem] text-gray-500 leading-relaxed font-light">
                            {wrapWords('The torn jeans tell a story of friction. His claws are too long, not decorative, but functional.')}
                        </p>
                    </div>
                </div>

                {/* === PHASE 3: SOMETHING CHANGED === */}
                <div ref={phase3Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 z-10">
                    <div className="text-center">
                        <p className="text-[10px] uppercase tracking-[0.6em] text-gray-400 mb-8">
                            {wrapWords('THEN')}
                        </p>
                        <h2 className="font-display text-[12vw] md:text-[10vw] leading-none text-[#F89AB1]">
                            {wrapWords('SOMETHING')}
                        </h2>
                        <h2 className="font-display text-[12vw] md:text-[10vw] leading-none text-[#3FAE9B] -mt-2">
                            {wrapWords('CHANGED')}
                        </h2>
                    </div>
                </div>

                {/* === PHASE 4: 3D EVOLUTION === */}
                <div ref={phase4Ref} className="absolute inset-0 pointer-events-none opacity-0 z-10">
                    {/* Giant background "3D" */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[50vw] text-gray-100 leading-none select-none pointer-events-none">
                        {wrapWords('3D')}
                    </div>
                    {/* Content */}
                    <div className="absolute right-16 top-1/2 -translate-y-1/2 max-w-md text-right">
                        <p className="text-[11px] uppercase tracking-[0.4em] text-[#7A4A7E] mb-4">
                            {wrapWords('TRANSLATED INTO VOLUME')}
                        </p>
                        <p className="text-[1.5rem] md:text-[2rem] text-gray-600 leading-snug font-light">
                            {wrapWords('Flat lines gained weight.')}
                        </p>
                        <p className="text-[1.5rem] md:text-[2rem] text-gray-600 leading-snug font-light">
                            {wrapWords('Shadows became fur.')}
                        </p>
                        <p className="text-[1.5rem] md:text-[2rem] text-gray-600 leading-snug font-light">
                            {wrapWords('Emotion became anatomy.')}
                        </p>
                    </div>
                </div>

                {/* === PHASE 5: BETWEEN WORLDS === */}
                <div ref={phase5Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 z-10 bg-white/95">
                    <p className="text-[11px] uppercase tracking-[0.6em] text-gray-400 mb-12">
                        {wrapWords('KEEL EXISTS BETWEEN')}
                    </p>
                    <div className="space-y-2 text-center">
                        <h3 className="font-display text-[5vw] md:text-[4vw] text-[#F89AB1]">{wrapWords('ANIMAL & HUMAN')}</h3>
                        <h3 className="font-display text-[5vw] md:text-[4vw] text-[#3FAE9B]">{wrapWords('INSTINCT & THOUGHT')}</h3>
                        <h3 className="font-display text-[5vw] md:text-[4vw] text-[#7A4A7E]">{wrapWords('ART & TECHNOLOGY')}</h3>
                    </div>
                </div>

                {/* === PHASE 6: TERRITORY === */}
                <div ref={phase6Ref} className="absolute inset-0 flex items-center justify-start p-16 pointer-events-none opacity-0 z-10">
                    <div className="max-w-2xl">
                        <h2 className="font-display text-[6vw] md:text-[4vw] leading-[1.1] text-[#3FAE9B] mb-8">
                            {wrapWords("THIS IS KEEL'S FIRST TERRITORY")}
                        </h2>
                        <div className="space-y-3 text-[1rem] md:text-[1.2rem] text-gray-500 font-light">
                            <p>{wrapWords('A place where he can exist without explanation.')}</p>
                            <p>{wrapWords('Where motion replaces justification.')}</p>
                            <p>{wrapWords('Where the journey matters more than the final pose.')}</p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 7: STILL BECOMING === */}
                <div ref={phase7Ref} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 z-10">
                    <div className="text-center max-w-xl px-8">
                        <p className="text-[1.1rem] md:text-[1.4rem] text-gray-400 font-light italic leading-relaxed mb-10">
                            {wrapWords('"He is not a mascot. He is not a hero. He is not finished."')}
                        </p>
                        <p className="text-[1rem] md:text-[1.2rem] text-gray-500 leading-relaxed mb-12">
                            {wrapWords('A character in transition — born from a sketch, shaped by digital space, moving forward one frame at a time.')}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.5em] text-[#F89AB1] font-bold">
                            {wrapWords('AND LIKE HIS CREATOR, KEEL IS STILL BECOMING.')}</p>
                    </div>
                </div>

                {/* === FINAL TITLE === */}
                <div ref={titleRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 z-20">
                    <h1 className="font-display text-[25vw] md:text-[20vw] text-[#F89AB1] leading-none tracking-tighter">KEEL</h1>
                    <p className="text-[10px] md:text-xs uppercase tracking-[1.5em] text-gray-400 mt-6">LINE TO LIFE</p>
                </div>

                {/* Flash */}
                <div ref={flashRef} className="absolute inset-0 bg-white opacity-0 pointer-events-none z-30" />
            </div>
        </div>
    );
};

export default StoryContainer;
