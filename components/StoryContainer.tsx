'use client';

import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryContainerProps {
    onComplete: () => void;
}

// SplitText Component for character animations
const SplitText: React.FC<{ children: string; className?: string }> = ({ children, className = '' }) => {
    return (
        <span className={`inline-block ${className}`}>
            {children.split('').map((char, i) => (
                <span
                    key={i}
                    className="split-char inline-block"
                    style={{ willChange: 'transform, opacity' }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </span>
            ))}
        </span>
    );
};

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

    // Phase refs
    const phase1Ref = useRef<HTMLDivElement>(null);
    const phase2Ref = useRef<HTMLDivElement>(null);
    const phase3Ref = useRef<HTMLDivElement>(null);
    const phase4Ref = useRef<HTMLDivElement>(null);
    const phase5Ref = useRef<HTMLDivElement>(null);
    const phase6Ref = useRef<HTMLDivElement>(null);
    const finaleRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const container = containerRef.current;
            if (!container) return;

            const allImages = [sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current];
            const allPhases = [phase1Ref.current, phase2Ref.current, phase3Ref.current, phase4Ref.current, phase5Ref.current, phase6Ref.current, finaleRef.current];

            // Initial states - everything hidden
            gsap.set(allImages, { opacity: 0, scale: 1.02 });
            gsap.set(allPhases, { opacity: 0, visibility: 'hidden' });
            gsap.set(flashRef.current, { opacity: 0 });

            // Easing
            const smooth = "power2.out";
            const snap = "power3.out";

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.2,
                    onUpdate: (self) => {
                        // Hide scroll indicator after scroll starts
                        if (self.progress > 0.02 && scrollIndicatorRef.current) {
                            gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.3 });
                        }
                        // Trigger 3D after complete
                        if (self.progress > 0.995 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ================================================
            // PHASE 1: BORN INCOMPLETE (0.00 - 0.15)
            // Sketch + intro text
            // ================================================
            tl.to(sketchRef.current, { opacity: 1, scale: 1, duration: 0.03, ease: smooth }, 0);
            tl.set(phase1Ref.current, { visibility: 'visible' }, 0.01);
            tl.to(phase1Ref.current, { opacity: 1, duration: 0.03 }, 0.01);

            // Character stagger
            tl.fromTo('.p1-char .split-char',
                { y: 60, opacity: 0, rotateX: -40 },
                { y: 0, opacity: 1, rotateX: 0, duration: 0.04, stagger: 0.002, ease: snap },
                0.02);

            // Fade out phase 1
            tl.to(phase1Ref.current, { opacity: 0, duration: 0.02 }, 0.13);
            tl.to(sketchRef.current, { opacity: 0, duration: 0.02 }, 0.14);

            // ================================================
            // PHASE 2: DRAWN TO SURVIVE (0.16 - 0.30)
            // Life image + survival text
            // ================================================
            tl.to(lifeRef.current, { opacity: 1, scale: 1, duration: 0.03, ease: smooth }, 0.16);
            tl.set(phase2Ref.current, { visibility: 'visible' }, 0.17);
            tl.fromTo(phase2Ref.current,
                { x: -80, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04, ease: snap },
                0.17);

            // Fade out phase 2
            tl.to(phase2Ref.current, { opacity: 0, x: 80, duration: 0.02 }, 0.28);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.02 }, 0.29);

            // ================================================
            // PHASE 3: SOMETHING CHANGED + EVO 1 (0.31 - 0.44)
            // First 3D evolution with text
            // ================================================
            tl.to(evo1Ref.current, { opacity: 1, scale: 1, duration: 0.03, ease: smooth }, 0.31);
            tl.set(phase3Ref.current, { visibility: 'visible' }, 0.32);
            tl.fromTo(phase3Ref.current,
                { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
                { clipPath: 'inset(0 0% 0 0)', duration: 0.05, ease: smooth },
                0.32);

            // Fade out phase 3
            tl.to(phase3Ref.current, { clipPath: 'inset(0 0 0 100%)', duration: 0.02 }, 0.42);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02 }, 0.43);

            // ================================================
            // PHASE 4: VOLUME + EVO 2/3 (0.45 - 0.60)
            // Lines of poetic text with evo images
            // ================================================
            tl.to(evo2Ref.current, { opacity: 1, scale: 1, duration: 0.02, ease: smooth }, 0.45);
            tl.set(phase4Ref.current, { visibility: 'visible' }, 0.46);
            tl.fromTo('.p4-line',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03, stagger: 0.015, ease: snap },
                0.46);

            // Swap to evo3 mid-phase
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.015 }, 0.52);
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.015 }, 0.52);

            // Fade out phase 4
            tl.to('.p4-line', { y: -30, opacity: 0, stagger: 0.01, duration: 0.02 }, 0.57);
            tl.to(phase4Ref.current, { opacity: 0, duration: 0.01 }, 0.59);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.01 }, 0.59);

            // ================================================
            // PHASE 5: 3D + EVO 4 + BETWEEN WORLDS (0.61 - 0.78)
            // Big 3D text + final evolution + dichotomies
            // ================================================
            tl.to(evo4Ref.current, { opacity: 1, scale: 1, duration: 0.03, ease: smooth }, 0.61);
            tl.set(phase5Ref.current, { visibility: 'visible' }, 0.62);

            // Scale up "3D" dramatically
            tl.fromTo('.p5-big',
                { scale: 0.2, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.05, ease: "back.out(1.2)" },
                0.62);

            // Dichotomies slide in
            tl.fromTo('.p5-line-1', { x: -150, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: snap }, 0.67);
            tl.fromTo('.p5-line-2', { x: 150, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: snap }, 0.69);
            tl.fromTo('.p5-line-3', { x: -150, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: snap }, 0.71);

            // Fade out phase 5
            tl.to(phase5Ref.current, { opacity: 0, scale: 1.05, duration: 0.02 }, 0.76);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.02 }, 0.77);

            // ================================================
            // PHASE 6: STILL BECOMING (0.79 - 0.90)
            // Manifesto text - final words before finale
            // ================================================
            tl.set(phase6Ref.current, { visibility: 'visible' }, 0.79);
            tl.fromTo(phase6Ref.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.03 },
                0.79);

            tl.fromTo('.p6-quote',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03, ease: smooth },
                0.80);

            tl.fromTo('.p6-sub',
                { y: 15, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.02, ease: smooth },
                0.83);

            tl.fromTo('.p6-final',
                { opacity: 0, color: '#9CA3AF' },
                { opacity: 1, color: '#F89AB1', duration: 0.02, ease: smooth },
                0.85);

            // Fade out phase 6
            tl.to(phase6Ref.current, { opacity: 0, y: -15, duration: 0.02 }, 0.89);

            // ================================================
            // FINALE: KEEL (0.91 - 0.99)
            // Name reveal with bounce, then transition
            // ================================================
            tl.set(finaleRef.current, { visibility: 'visible' }, 0.91);
            tl.to(finaleRef.current, { opacity: 1, duration: 0.02 }, 0.91);

            // Letters bounce in
            tl.fromTo('.finale-letter',
                { y: 120, opacity: 0, scale: 0.6 },
                { y: 0, opacity: 1, scale: 1, duration: 0.03, stagger: 0.008, ease: "back.out(1.5)" },
                0.92);

            tl.fromTo('.finale-sub',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.02, ease: smooth },
                0.96);

            // Flash to white (transition to 3D)
            tl.to(flashRef.current, { opacity: 1, duration: 0.03 }, 0.98);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[900vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === IMAGES (Center) === */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch" className="h-[50vh] w-auto object-contain" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel colored" className="absolute h-[50vh] w-auto object-contain" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel 3D v1" className="absolute h-[50vh] w-auto object-contain" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D v2" className="absolute h-[50vh] w-auto object-contain" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel 3D v3" className="absolute h-[50vh] w-auto object-contain" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel 3D final" className="absolute h-[50vh] w-auto object-contain" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-50">
                    <div className="w-[2px] h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent relative overflow-hidden rounded-full">
                        <div className="absolute w-full h-6 bg-gradient-to-b from-[#F89AB1] to-[#3FAE9B] animate-scroll-drop rounded-full" />
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.5em] text-gray-400">Scroll</span>
                </div>

                {/* === PHASE 1: BORN INCOMPLETE === */}
                <div ref={phase1Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-10">
                    <div className="text-center pt-6 md:pt-12">
                        <p className="text-[9px] md:text-[10px] uppercase tracking-[0.7em] text-gray-400 mb-4">From Line to Life</p>
                        <h2 className="p1-char font-display text-[11vw] md:text-[9vw] leading-[0.9] text-[#F89AB1]">
                            <SplitText>BORN INCOMPLETE</SplitText>
                        </h2>
                    </div>
                    <div className="text-center pb-6 md:pb-12">
                        <p className="text-sm md:text-base text-gray-500 font-light max-w-md mx-auto">
                            At first, he existed only as lines on paper —<br />
                            <span className="text-gray-400">sharp, nervous strokes drawn late.</span>
                        </p>
                    </div>
                </div>

                {/* === PHASE 2: DRAWN TO SURVIVE === */}
                <div ref={phase2Ref} className="absolute inset-0 z-20 pointer-events-none flex items-end pb-10 md:pb-16 px-6 md:px-12">
                    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-end justify-between gap-6">
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-3">Not Cute</p>
                            <h2 className="font-display text-[12vw] md:text-[7vw] leading-[0.9] text-[#3FAE9B]">
                                DRAWN TO<br />SURVIVE
                            </h2>
                        </div>
                        <div className="text-right max-w-xs">
                            <p className="text-sm md:text-base text-gray-600 font-light">
                                The torn jeans tell a story of friction.
                            </p>
                            <p className="text-sm md:text-base text-gray-500 font-light mt-1">
                                His claws are <span className="text-[#F89AB1]">functional</span>.
                            </p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 3: SOMETHING CHANGED === */}
                <div ref={phase3Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center px-6 md:px-12">
                    <div className="max-w-lg">
                        <p className="text-[9px] uppercase tracking-[0.5em] text-gray-400 mb-4">Then</p>
                        <h2 className="font-display text-[14vw] md:text-[8vw] leading-[0.9] text-[#F89AB1]">SOMETHING</h2>
                        <h2 className="font-display text-[14vw] md:text-[8vw] leading-[0.9] text-[#3FAE9B] mt-1">CHANGED</h2>
                        <div className="mt-6 h-[3px] w-20 bg-gradient-to-r from-[#F89AB1] to-[#3FAE9B] rounded-full" />
                    </div>
                </div>

                {/* === PHASE 4: VOLUME === */}
                <div ref={phase4Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-end px-6 md:px-12">
                    <div className="text-right max-w-md">
                        <p className="p4-line text-[9px] uppercase tracking-[0.4em] text-[#7A4A7E] mb-6">Translated into Volume</p>
                        <p className="p4-line text-xl md:text-3xl text-gray-700 font-light">Flat lines gained weight.</p>
                        <p className="p4-line text-xl md:text-3xl text-gray-600 font-light mt-3">Shadows became fur.</p>
                        <p className="p4-line text-xl md:text-3xl text-gray-500 font-light mt-3">
                            Emotion became <span className="text-[#3FAE9B]">anatomy</span>.
                        </p>
                    </div>
                </div>

                {/* === PHASE 5: 3D + BETWEEN WORLDS === */}
                <div ref={phase5Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center">
                    <h2 className="p5-big font-display text-[35vw] md:text-[25vw] leading-none text-[#3FAE9B]/80">3D</h2>
                    <div className="mt-6 space-y-2 text-center">
                        <p className="text-[9px] uppercase tracking-[0.6em] text-gray-400 mb-4">Keel Exists Between</p>
                        <h3 className="p5-line-1 font-display text-[5vw] md:text-[3vw] text-[#F89AB1]">ANIMAL & HUMAN</h3>
                        <h3 className="p5-line-2 font-display text-[5vw] md:text-[3vw] text-[#3FAE9B]">INSTINCT & THOUGHT</h3>
                        <h3 className="p5-line-3 font-display text-[5vw] md:text-[3vw] text-[#7A4A7E]">ART & TECHNOLOGY</h3>
                    </div>
                </div>

                {/* === PHASE 6: STILL BECOMING === */}
                <div ref={phase6Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center bg-white/95 px-6">
                    <div className="max-w-xl text-center">
                        <p className="p6-quote text-lg md:text-xl text-gray-600 font-light italic leading-relaxed">
                            "He is not a mascot.<br />He is not a hero.<br />He is not finished."
                        </p>
                        <p className="p6-sub text-sm text-gray-500 font-light mt-6">
                            A character in transition — born from a sketch,<br />shaped by digital space.
                        </p>
                        <p className="p6-final text-[10px] uppercase tracking-[0.4em] font-medium mt-6">
                            Keel is still becoming.
                        </p>
                    </div>
                </div>

                {/* === FINALE: KEEL === */}
                <div ref={finaleRef} className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center bg-white">
                    <h1 className="font-display text-[28vw] md:text-[22vw] leading-none tracking-tight">
                        <span className="finale-letter inline-block text-[#F89AB1]">K</span>
                        <span className="finale-letter inline-block text-[#3FAE9B]">E</span>
                        <span className="finale-letter inline-block text-[#7A4A7E]">E</span>
                        <span className="finale-letter inline-block text-[#F89AB1]">L</span>
                    </h1>
                    <p className="finale-sub text-[9px] md:text-[10px] uppercase tracking-[1.2em] text-gray-400 mt-4">
                        Line to Life
                    </p>
                </div>

                {/* Flash transition */}
                <div ref={flashRef} className="absolute inset-0 bg-white pointer-events-none z-40" />
            </div>
        </div>
    );
};

export default StoryContainer;
