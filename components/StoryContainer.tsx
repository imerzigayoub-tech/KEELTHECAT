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

    // Text refs - separate for clean state management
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

            // Reset all states properly
            const images = [sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current];
            const texts = [text1Ref.current, text2Ref.current, text3Ref.current, text4Ref.current, text5Ref.current, text6Ref.current, text7Ref.current, finaleRef.current];

            // Clear initial states
            gsap.set(images, { opacity: 0 });
            gsap.set(texts, { opacity: 0 });
            gsap.set(flashRef.current, { opacity: 0 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.2,
                    onUpdate: (self) => {
                        if (self.progress > 0.02 && scrollIndicatorRef.current) {
                            gsap.set(scrollIndicatorRef.current, { opacity: 0 });
                        }
                        if (self.progress > 0.995 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ================================================
            // PHASE 1: SKETCH (0 - 0.12)
            // Text: TOP - avoids center character
            // ================================================
            // IN
            tl.to(sketchRef.current, { opacity: 1, duration: 0.02 }, 0);
            tl.to(text1Ref.current, { opacity: 1, duration: 0.02 }, 0.01);
            tl.fromTo('.p1-title', { y: 40 }, { y: 0, duration: 0.03 }, 0.01);
            tl.fromTo('.p1-sub', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.02 }, 0.03);
            // OUT
            tl.to(text1Ref.current, { opacity: 0, duration: 0.015 }, 0.10);
            tl.to(sketchRef.current, { opacity: 0, duration: 0.015 }, 0.11);

            // ================================================
            // PHASE 2: LIFE (0.13 - 0.25)
            // Text: BOTTOM LEFT & RIGHT - character stays center
            // ================================================
            tl.to(lifeRef.current, { opacity: 1, duration: 0.02 }, 0.13);
            tl.to(text2Ref.current, { opacity: 1, duration: 0.02 }, 0.14);
            tl.fromTo('.p2-left', { x: -60 }, { x: 0, duration: 0.03 }, 0.14);
            tl.fromTo('.p2-right', { x: 60 }, { x: 0, duration: 0.03 }, 0.15);
            // OUT
            tl.to(text2Ref.current, { opacity: 0, duration: 0.015 }, 0.23);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.015 }, 0.24);

            // ================================================
            // PHASE 3: EVO_1 (0.26 - 0.38)
            // Text: LEFT SIDE
            // ================================================
            tl.to(evo1Ref.current, { opacity: 1, duration: 0.02 }, 0.26);
            tl.to(text3Ref.current, { opacity: 1, duration: 0.02 }, 0.27);
            tl.fromTo('.p3-title', { x: -50 }, { x: 0, duration: 0.04 }, 0.27);
            tl.fromTo('.p3-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.02 }, 0.30);
            // OUT
            tl.to(text3Ref.current, { opacity: 0, duration: 0.015 }, 0.36);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.015 }, 0.37);

            // ================================================
            // PHASE 4: EVO_2 (0.39 - 0.51)
            // Text: RIGHT SIDE - poetic lines
            // ================================================
            tl.to(evo2Ref.current, { opacity: 1, duration: 0.02 }, 0.39);
            tl.to(text4Ref.current, { opacity: 1, duration: 0.02 }, 0.40);
            tl.fromTo('.p4-line', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.02, stagger: 0.015 }, 0.40);
            // OUT
            tl.to(text4Ref.current, { opacity: 0, duration: 0.015 }, 0.49);
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.015 }, 0.50);

            // ================================================
            // PHASE 5: EVO_3 (0.52 - 0.64)
            // Text: RIGHT SIDE - anatomy focus
            // ================================================
            tl.to(evo3Ref.current, { opacity: 1, duration: 0.02 }, 0.52);
            tl.to(text5Ref.current, { opacity: 1, duration: 0.02 }, 0.53);
            tl.fromTo('.p5-line', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.02, stagger: 0.012 }, 0.53);
            // OUT
            tl.to(text5Ref.current, { opacity: 0, duration: 0.015 }, 0.62);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.015 }, 0.63);

            // ================================================
            // PHASE 6: EVO_4 (0.65 - 0.79)
            // Text: TOP + BOTTOM - split around character
            // ================================================
            tl.to(evo4Ref.current, { opacity: 1, duration: 0.02 }, 0.65);
            tl.to(text6Ref.current, { opacity: 1, duration: 0.02 }, 0.66);
            tl.fromTo('.p6-top', { y: -30 }, { y: 0, duration: 0.03 }, 0.66);
            tl.fromTo('.p6-d1', { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.02 }, 0.69);
            tl.fromTo('.p6-d2', { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.02 }, 0.71);
            tl.fromTo('.p6-d3', { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.02 }, 0.73);
            // OUT
            tl.to(text6Ref.current, { opacity: 0, duration: 0.015 }, 0.77);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.015 }, 0.78);

            // ================================================
            // PHASE 7: MANIFESTO (0.80 - 0.91)
            // Text: CENTER on white bg (no character)
            // ================================================
            tl.to(text7Ref.current, { opacity: 1, duration: 0.02 }, 0.80);
            tl.fromTo('.p7-quote', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.025 }, 0.81);
            tl.fromTo('.p7-sub', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.84);
            tl.fromTo('.p7-final', { opacity: 0 }, { opacity: 1, color: '#F89AB1', duration: 0.02 }, 0.87);
            // OUT
            tl.to(text7Ref.current, { opacity: 0, duration: 0.015 }, 0.90);

            // ================================================
            // FINALE: KEEL (0.92 - 1.0)
            // ================================================
            tl.to(finaleRef.current, { opacity: 1, duration: 0.02 }, 0.92);
            tl.fromTo('.fin-letter',
                { y: 80, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.025, stagger: 0.01, ease: "back.out(1.2)" },
                0.93);
            tl.fromTo('.fin-sub', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.97);
            // Flash
            tl.to(flashRef.current, { opacity: 1, duration: 0.015 }, 0.99);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[700vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === CHARACTER IMAGES (Always centered) === */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch" className="h-[45vh] w-auto object-contain" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel colored" className="absolute h-[45vh] w-auto object-contain" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel 3D v1" className="absolute h-[45vh] w-auto object-contain" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D v2" className="absolute h-[45vh] w-auto object-contain" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel 3D v3" className="absolute h-[45vh] w-auto object-contain" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel 3D final" className="absolute h-[45vh] w-auto object-contain" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50">
                    <div className="w-[1px] h-8 bg-gray-300 relative overflow-hidden">
                        <div className="absolute w-full h-4 bg-[#F89AB1] animate-scroll-drop" />
                    </div>
                    <span className="text-[7px] uppercase tracking-[0.4em] text-gray-400">Scroll</span>
                </div>

                {/* === TEXT 1: TOP ZONE === */}
                <div ref={text1Ref} className="absolute top-0 left-0 right-0 z-20 pointer-events-none pt-8 md:pt-12 px-6">
                    <div className="text-center">
                        <p className="text-[7px] md:text-[9px] uppercase tracking-[0.7em] text-gray-400 mb-2">From Line to Life</p>
                        <h2 className="p1-title font-display text-[10vw] md:text-[7vw] leading-[0.9] text-[#F89AB1]">
                            BORN INCOMPLETE
                        </h2>
                        <p className="p1-sub text-xs md:text-sm text-gray-500 font-light mt-3 max-w-xs mx-auto">
                            Lines on paper — sharp, nervous strokes.
                        </p>
                    </div>
                </div>

                {/* === TEXT 2: BOTTOM SPLIT === */}
                <div ref={text2Ref} className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none pb-8 md:pb-12 px-6">
                    <div className="flex justify-between items-end max-w-4xl mx-auto">
                        <div className="p2-left">
                            <p className="text-[7px] uppercase tracking-[0.4em] text-[#7A4A7E] mb-1">Not Cute</p>
                            <h2 className="font-display text-[9vw] md:text-[5vw] leading-[0.9] text-[#3FAE9B]">DRAWN TO</h2>
                        </div>
                        <div className="p2-right text-right">
                            <h2 className="font-display text-[9vw] md:text-[5vw] leading-[0.9] text-[#F89AB1]">SURVIVE</h2>
                            <p className="text-[8px] text-gray-500 mt-1">Functional claws.</p>
                        </div>
                    </div>
                </div>

                {/* === TEXT 3: LEFT SIDE === */}
                <div ref={text3Ref} className="absolute left-0 top-0 bottom-0 z-20 pointer-events-none flex items-center pl-6 md:pl-10">
                    <div className="max-w-[30vw]">
                        <p className="text-[7px] uppercase tracking-[0.4em] text-gray-400 mb-2">Then</p>
                        <h2 className="p3-title font-display text-[8vw] md:text-[5vw] leading-[0.9] text-[#F89AB1]">SOMETHING</h2>
                        <h2 className="p3-title font-display text-[8vw] md:text-[5vw] leading-[0.9] text-[#3FAE9B]">CHANGED</h2>
                        <div className="p3-bar mt-3 h-[2px] w-16 bg-gradient-to-r from-[#F89AB1] to-[#3FAE9B] origin-left" />
                    </div>
                </div>

                {/* === TEXT 4: RIGHT SIDE === */}
                <div ref={text4Ref} className="absolute right-0 top-0 bottom-0 z-20 pointer-events-none flex items-center justify-end pr-6 md:pr-10">
                    <div className="text-right max-w-[35vw]">
                        <p className="p4-line text-[7px] uppercase tracking-[0.4em] text-[#7A4A7E] mb-3">Volume</p>
                        <p className="p4-line text-base md:text-xl text-gray-600 font-light">Flat lines gained weight.</p>
                        <p className="p4-line text-base md:text-xl text-gray-500 font-light mt-2">Shadows became fur.</p>
                    </div>
                </div>

                {/* === TEXT 5: RIGHT SIDE === */}
                <div ref={text5Ref} className="absolute right-0 top-0 bottom-0 z-20 pointer-events-none flex items-center justify-end pr-6 md:pr-10">
                    <div className="text-right max-w-[35vw]">
                        <p className="p5-line text-base md:text-lg text-gray-600 font-light">Emotion became</p>
                        <p className="p5-line text-2xl md:text-4xl text-[#3FAE9B] font-display mt-1">ANATOMY</p>
                        <p className="p5-line text-[9px] text-gray-500 font-light mt-3">
                            Too much arm, too much ear.
                        </p>
                    </div>
                </div>

                {/* === TEXT 6: TOP + BOTTOM (around character) === */}
                <div ref={text6Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between py-8 md:py-12 px-6">
                    {/* Top */}
                    <div className="p6-top text-center">
                        <h2 className="font-display text-[18vw] md:text-[12vw] leading-none text-[#3FAE9B]/60">3D</h2>
                    </div>
                    {/* Bottom - dichotomies */}
                    <div className="text-center space-y-1">
                        <p className="text-[7px] uppercase tracking-[0.5em] text-gray-400 mb-2">Between Worlds</p>
                        <p className="p6-d1 font-display text-[3.5vw] md:text-[2vw] text-[#F89AB1]">ANIMAL & HUMAN</p>
                        <p className="p6-d2 font-display text-[3.5vw] md:text-[2vw] text-[#3FAE9B]">INSTINCT & THOUGHT</p>
                        <p className="p6-d3 font-display text-[3.5vw] md:text-[2vw] text-[#7A4A7E]">ART & TECHNOLOGY</p>
                    </div>
                </div>

                {/* === TEXT 7: MANIFESTO (full white bg) === */}
                <div ref={text7Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center bg-white px-6">
                    <div className="max-w-md text-center">
                        <p className="p7-quote text-sm md:text-base text-gray-600 font-light italic leading-relaxed">
                            "He is not a mascot.<br />He is not a hero.<br />He is not finished."
                        </p>
                        <p className="p7-sub text-[10px] text-gray-500 font-light mt-4">
                            Born from a sketch, shaped by digital space.
                        </p>
                        <p className="p7-final text-[8px] uppercase tracking-[0.4em] font-medium text-gray-400 mt-4">
                            Keel is still becoming
                        </p>
                    </div>
                </div>

                {/* === FINALE === */}
                <div ref={finaleRef} className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center bg-white">
                    <h1 className="font-display text-[24vw] md:text-[18vw] leading-none tracking-tight">
                        <span className="fin-letter inline-block text-[#F89AB1]">K</span>
                        <span className="fin-letter inline-block text-[#3FAE9B]">E</span>
                        <span className="fin-letter inline-block text-[#7A4A7E]">E</span>
                        <span className="fin-letter inline-block text-[#F89AB1]">L</span>
                    </h1>
                    <p className="fin-sub text-[7px] md:text-[8px] uppercase tracking-[1em] text-gray-400 mt-2">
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
