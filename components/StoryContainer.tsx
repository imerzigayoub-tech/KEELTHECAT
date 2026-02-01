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
    const text1Ref = useRef<HTMLDivElement>(null);
    const text2Ref = useRef<HTMLDivElement>(null);
    const text3Ref = useRef<HTMLDivElement>(null);
    const text4Ref = useRef<HTMLDivElement>(null);
    const text5Ref = useRef<HTMLDivElement>(null);
    const text6Ref = useRef<HTMLDivElement>(null);
    const text7Ref = useRef<HTMLDivElement>(null);
    const finaleRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const container = containerRef.current;
            if (!container) return;

            const allImages = [sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current];
            const allTexts = [text1Ref.current, text2Ref.current, text3Ref.current, text4Ref.current, text5Ref.current, text6Ref.current, text7Ref.current, finaleRef.current];

            // Initial states
            gsap.set(allImages, { opacity: 0, scale: 1.03 });
            gsap.set(allTexts, { opacity: 0, visibility: 'hidden' });
            gsap.set(flashRef.current, { opacity: 0 });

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
                        if (self.progress > 0.99 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ================================================
            // PHASE 1: SKETCH (0.00 - 0.13)
            // "Born Incomplete" - Parallax title + floating sub
            // ================================================
            tl.to(sketchRef.current, { opacity: 1, scale: 1, duration: 0.03 }, 0);
            tl.set(text1Ref.current, { visibility: 'visible' }, 0.01);

            // Title floats up with parallax
            tl.fromTo('.t1-title',
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.04 },
                0.01);

            // Subtitle follows slower (parallax effect)
            tl.fromTo('.t1-sub',
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.04 },
                0.03);

            tl.to(text1Ref.current, { opacity: 1, duration: 0.01 }, 0.01);

            // Exit
            tl.to('.t1-title', { y: -50, opacity: 0, duration: 0.02 }, 0.11);
            tl.to('.t1-sub', { y: -30, opacity: 0, duration: 0.02 }, 0.11);
            tl.to(sketchRef.current, { opacity: 0, duration: 0.02 }, 0.12);

            // ================================================
            // PHASE 2: LIFE (0.14 - 0.26)
            // "Drawn to Survive" - Words split from sides
            // ================================================
            tl.to(lifeRef.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.14);
            tl.set(text2Ref.current, { visibility: 'visible' }, 0.15);
            tl.to(text2Ref.current, { opacity: 1, duration: 0.01 }, 0.15);

            // "DRAWN TO" from left, "SURVIVE" from right
            tl.fromTo('.t2-left',
                { x: -150, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04 },
                0.15);
            tl.fromTo('.t2-right',
                { x: 150, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04 },
                0.16);
            tl.fromTo('.t2-desc',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03 },
                0.18);

            // Exit
            tl.to('.t2-left', { x: -100, opacity: 0, duration: 0.02 }, 0.24);
            tl.to('.t2-right', { x: 100, opacity: 0, duration: 0.02 }, 0.24);
            tl.to('.t2-desc', { opacity: 0, duration: 0.01 }, 0.24);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.02 }, 0.25);

            // ================================================
            // PHASE 3: EVO_1 (0.27 - 0.39)
            // "Something Changed" - Clip-path + gradient bar
            // ================================================
            tl.to(evo1Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.27);
            tl.set(text3Ref.current, { visibility: 'visible' }, 0.28);
            tl.to(text3Ref.current, { opacity: 1, duration: 0.01 }, 0.28);

            tl.fromTo('.t3-title',
                { clipPath: 'inset(0 100% 0 0)' },
                { clipPath: 'inset(0 0% 0 0)', duration: 0.05 },
                0.28);
            tl.fromTo('.t3-bar',
                { scaleX: 0, transformOrigin: 'left' },
                { scaleX: 1, duration: 0.03 },
                0.32);

            // Exit
            tl.to('.t3-title', { clipPath: 'inset(0 0 0 100%)', duration: 0.02 }, 0.37);
            tl.to('.t3-bar', { scaleX: 0, transformOrigin: 'right', duration: 0.02 }, 0.37);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02 }, 0.38);

            // ================================================
            // PHASE 4: EVO_2 (0.40 - 0.52)
            // "Volume" - Word-by-word scale up
            // ================================================
            tl.to(evo2Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.40);
            tl.set(text4Ref.current, { visibility: 'visible' }, 0.41);
            tl.to(text4Ref.current, { opacity: 1, duration: 0.01 }, 0.41);

            // Each line scales up
            tl.fromTo('.t4-line1',
                { scale: 0.3, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.03 },
                0.41);
            tl.fromTo('.t4-line2',
                { scale: 0.3, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.03 },
                0.44);
            tl.fromTo('.t4-line3',
                { scale: 0.3, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.03 },
                0.47);

            // Exit
            tl.to(text4Ref.current, { opacity: 0, scale: 1.1, duration: 0.02 }, 0.50);
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.02 }, 0.51);

            // ================================================
            // PHASE 5: EVO_3 (0.53 - 0.65)
            // "Anatomy" - Staggered poetry lines
            // ================================================
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.53);
            tl.set(text5Ref.current, { visibility: 'visible' }, 0.54);
            tl.to(text5Ref.current, { opacity: 1, duration: 0.01 }, 0.54);

            tl.fromTo('.t5-line',
                { y: 40, opacity: 0, rotateX: -20 },
                { y: 0, opacity: 1, rotateX: 0, duration: 0.03, stagger: 0.015 },
                0.54);

            // Exit
            tl.to('.t5-line', { y: -30, opacity: 0, stagger: 0.01, duration: 0.02 }, 0.63);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.02 }, 0.64);

            // ================================================
            // PHASE 6: EVO_4 (0.66 - 0.80)
            // "3D + Between Worlds" - Rotating title + dichotomies
            // ================================================
            tl.to(evo4Ref.current, { opacity: 1, scale: 1, duration: 0.03 }, 0.66);
            tl.set(text6Ref.current, { visibility: 'visible' }, 0.67);
            tl.to(text6Ref.current, { opacity: 1, duration: 0.01 }, 0.67);

            // Giant "3D" scales and rotates
            tl.fromTo('.t6-big',
                { scale: 0.1, rotation: -15, opacity: 0 },
                { scale: 1, rotation: 0, opacity: 0.7, duration: 0.05 },
                0.67);

            // Dichotomies slide in alternating
            tl.fromTo('.t6-d1', { x: -120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03 }, 0.71);
            tl.fromTo('.t6-d2', { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03 }, 0.73);
            tl.fromTo('.t6-d3', { x: -120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03 }, 0.75);

            // Exit
            tl.to('.t6-d1, .t6-d2, .t6-d3', { opacity: 0, duration: 0.02 }, 0.78);
            tl.to('.t6-big', { scale: 1.2, opacity: 0, duration: 0.02 }, 0.78);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.02 }, 0.79);

            // ================================================
            // PHASE 7: MANIFESTO (0.81 - 0.92)
            // "Still Becoming" - Final words on white
            // ================================================
            tl.set(text7Ref.current, { visibility: 'visible' }, 0.81);
            tl.to(text7Ref.current, { opacity: 1, duration: 0.02 }, 0.81);

            tl.fromTo('.t7-quote',
                { y: 25, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03 },
                0.82);
            tl.fromTo('.t7-sub',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.02 },
                0.85);
            tl.fromTo('.t7-final',
                { opacity: 0, letterSpacing: '0.2em' },
                { opacity: 1, letterSpacing: '0.5em', color: '#F89AB1', duration: 0.03 },
                0.87);

            // Exit
            tl.to(text7Ref.current, { opacity: 0, y: -20, duration: 0.02 }, 0.91);

            // ================================================
            // FINALE: KEEL (0.93 - 0.99)
            // Bouncing letters → Flash → 3D World
            // ================================================
            tl.set(finaleRef.current, { visibility: 'visible' }, 0.93);
            tl.to(finaleRef.current, { opacity: 1, duration: 0.01 }, 0.93);

            tl.fromTo('.fin-letter',
                { y: 150, opacity: 0, scale: 0.5, rotation: -10 },
                { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 0.03, stagger: 0.008, ease: "back.out(1.4)" },
                0.93);

            tl.fromTo('.fin-sub',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.02 },
                0.97);

            // Flash to transition
            tl.to(flashRef.current, { opacity: 1, duration: 0.02 }, 0.99);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[800vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === IMAGES === */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch" className="h-[48vh] w-auto object-contain" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel colored" className="absolute h-[48vh] w-auto object-contain" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel 3D v1" className="absolute h-[48vh] w-auto object-contain" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D v2" className="absolute h-[48vh] w-auto object-contain" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel 3D v3" className="absolute h-[48vh] w-auto object-contain" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel 3D final" className="absolute h-[48vh] w-auto object-contain" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50">
                    <div className="w-[2px] h-10 bg-gray-300 relative overflow-hidden rounded-full">
                        <div className="absolute w-full h-5 bg-gradient-to-b from-[#F89AB1] to-[#3FAE9B] animate-scroll-drop rounded-full" />
                    </div>
                    <span className="text-[8px] uppercase tracking-[0.5em] text-gray-400">Scroll</span>
                </div>

                {/* === TEXT 1: BORN INCOMPLETE === */}
                <div ref={text1Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-10">
                    <div className="text-center pt-4 md:pt-8">
                        <p className="text-[8px] md:text-[10px] uppercase tracking-[0.8em] text-gray-400 mb-3">From Line to Life</p>
                        <h2 className="t1-title font-display text-[13vw] md:text-[10vw] leading-[0.85] text-[#F89AB1]">
                            BORN<br />INCOMPLETE
                        </h2>
                    </div>
                    <div className="t1-sub text-center pb-4 md:pb-8">
                        <p className="text-sm md:text-base text-gray-500 font-light max-w-sm mx-auto leading-relaxed">
                            Lines on paper — sharp, nervous strokes<br />
                            <span className="text-gray-400">drawn late, when ideas refuse to sleep.</span>
                        </p>
                    </div>
                </div>

                {/* === TEXT 2: DRAWN TO SURVIVE === */}
                <div ref={text2Ref} className="absolute inset-0 z-20 pointer-events-none flex items-end pb-10 md:pb-14 px-6 md:px-10">
                    <div className="w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-4">
                        <div className="t2-left">
                            <p className="text-[8px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-2">Not Cute</p>
                            <h2 className="font-display text-[14vw] md:text-[8vw] leading-[0.85] text-[#3FAE9B]">DRAWN TO</h2>
                        </div>
                        <div className="t2-right text-right">
                            <h2 className="font-display text-[14vw] md:text-[8vw] leading-[0.85] text-[#F89AB1]">SURVIVE</h2>
                        </div>
                    </div>
                    <p className="t2-desc absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-500 text-center">
                        His claws are functional, not decorative.
                    </p>
                </div>

                {/* === TEXT 3: SOMETHING CHANGED === */}
                <div ref={text3Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center px-6 md:px-10">
                    <div>
                        <p className="text-[8px] uppercase tracking-[0.5em] text-gray-400 mb-3">Then</p>
                        <h2 className="t3-title font-display text-[16vw] md:text-[10vw] leading-[0.85]">
                            <span className="text-[#F89AB1]">SOMETHING</span><br />
                            <span className="text-[#3FAE9B]">CHANGED</span>
                        </h2>
                        <div className="t3-bar mt-5 h-1 w-28 bg-gradient-to-r from-[#F89AB1] to-[#3FAE9B] rounded-full" />
                    </div>
                </div>

                {/* === TEXT 4: VOLUME (EVO_2) === */}
                <div ref={text4Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
                    <div className="text-center">
                        <p className="text-[8px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-4">Translated into</p>
                        <h2 className="t4-line1 font-display text-[12vw] md:text-[7vw] leading-none text-gray-700">VOLUME</h2>
                        <p className="t4-line2 text-lg md:text-2xl text-gray-500 font-light mt-4">Flat lines gained weight.</p>
                        <p className="t4-line3 text-lg md:text-2xl text-gray-400 font-light mt-2">Shadows became fur.</p>
                    </div>
                </div>

                {/* === TEXT 5: ANATOMY (EVO_3) === */}
                <div ref={text5Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-end px-6 md:px-10">
                    <div className="text-right max-w-md">
                        <p className="t5-line text-xl md:text-2xl text-gray-600 font-light">Emotion became</p>
                        <p className="t5-line text-3xl md:text-5xl text-[#3FAE9B] font-display mt-2">ANATOMY</p>
                        <p className="t5-line text-sm text-gray-500 font-light mt-4 max-w-xs ml-auto">
                            Proportions uncomfortable on purpose —<br />too much arm, too much ear.
                        </p>
                    </div>
                </div>

                {/* === TEXT 6: 3D + BETWEEN WORLDS (EVO_4) === */}
                <div ref={text6Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center">
                    <h2 className="t6-big font-display text-[40vw] md:text-[28vw] leading-none text-[#3FAE9B]">3D</h2>
                    <div className="mt-4 space-y-1 text-center">
                        <p className="text-[8px] uppercase tracking-[0.6em] text-gray-400 mb-3">Between Worlds</p>
                        <p className="t6-d1 font-display text-[4vw] md:text-[2.5vw] text-[#F89AB1]">ANIMAL & HUMAN</p>
                        <p className="t6-d2 font-display text-[4vw] md:text-[2.5vw] text-[#3FAE9B]">INSTINCT & THOUGHT</p>
                        <p className="t6-d3 font-display text-[4vw] md:text-[2.5vw] text-[#7A4A7E]">ART & TECHNOLOGY</p>
                    </div>
                </div>

                {/* === TEXT 7: STILL BECOMING === */}
                <div ref={text7Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center bg-white px-6">
                    <div className="max-w-lg text-center">
                        <p className="t7-quote text-base md:text-lg text-gray-600 font-light italic leading-relaxed">
                            "He is not a mascot.<br />He is not a hero.<br />He is not finished."
                        </p>
                        <p className="t7-sub text-xs md:text-sm text-gray-500 font-light mt-5">
                            Born from a sketch, shaped by digital space.
                        </p>
                        <p className="t7-final text-[9px] uppercase tracking-[0.3em] font-medium text-gray-400 mt-5">
                            Keel is still becoming
                        </p>
                    </div>
                </div>

                {/* === FINALE: KEEL === */}
                <div ref={finaleRef} className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center bg-white">
                    <h1 className="font-display text-[26vw] md:text-[20vw] leading-none tracking-tight">
                        <span className="fin-letter inline-block text-[#F89AB1]">K</span>
                        <span className="fin-letter inline-block text-[#3FAE9B]">E</span>
                        <span className="fin-letter inline-block text-[#7A4A7E]">E</span>
                        <span className="fin-letter inline-block text-[#F89AB1]">L</span>
                    </h1>
                    <p className="fin-sub text-[8px] md:text-[9px] uppercase tracking-[1em] text-gray-400 mt-3">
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
