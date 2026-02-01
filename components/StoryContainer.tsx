'use client';

import React, { useRef, useLayoutEffect, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryContainerProps {
    onComplete: () => void;
}

// ========================================
// SPLIT TEXT COMPONENT - Premium Text Animation
// ========================================
interface SplitTextProps {
    children: string;
    className?: string;
    type?: 'chars' | 'words' | 'lines';
    delay?: number;
}

const SplitText: React.FC<SplitTextProps> = ({
    children,
    className = '',
    type = 'chars',
    delay = 0
}) => {
    const containerRef = useRef<HTMLSpanElement>(null);

    const elements = type === 'chars'
        ? children.split('')
        : type === 'words'
            ? children.split(' ')
            : [children];

    return (
        <span ref={containerRef} className={`inline-block ${className}`}>
            {elements.map((el, i) => (
                <span
                    key={i}
                    className="split-element inline-block"
                    style={{
                        animationDelay: `${delay + i * 0.03}s`,
                        willChange: 'transform, opacity'
                    }}
                >
                    {el === ' ' ? '\u00A0' : el}
                    {type === 'words' && i < elements.length - 1 ? '\u00A0' : ''}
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

    // Phase container refs
    const phase1Ref = useRef<HTMLDivElement>(null);
    const phase2Ref = useRef<HTMLDivElement>(null);
    const phase3Ref = useRef<HTMLDivElement>(null);
    const phase4Ref = useRef<HTMLDivElement>(null);
    const phase5Ref = useRef<HTMLDivElement>(null);
    const phase6Ref = useRef<HTMLDivElement>(null);
    const phase7Ref = useRef<HTMLDivElement>(null);
    const finaleRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const container = containerRef.current;
            if (!container) return;

            const allImages = [sketchRef.current, lifeRef.current, evo1Ref.current, evo2Ref.current, evo3Ref.current, evo4Ref.current];
            const allPhases = [phase1Ref.current, phase2Ref.current, phase3Ref.current, phase4Ref.current, phase5Ref.current, phase6Ref.current, phase7Ref.current, finaleRef.current];

            // Initial states
            gsap.set(allImages, { opacity: 0, scale: 1.05 });
            gsap.set(allPhases, { opacity: 0, visibility: 'hidden' });
            gsap.set(flashRef.current, { opacity: 0 });

            // Custom easing
            const smoothEase = "power3.out";
            const snapEase = "power4.out";
            const dramaticEase = "expo.out";

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.5,
                    onUpdate: (self) => {
                        if (self.progress > 0.01 && scrollIndicatorRef.current) {
                            gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.5 });
                        }
                        if (self.progress > 0.98 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ========================================
            // PHASE 1: BORN INCOMPLETE (0 - 0.12)
            // Character stagger reveal from bottom with blur
            // ========================================
            tl.to(sketchRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.05,
                ease: smoothEase
            }, 0);

            tl.set(phase1Ref.current, { visibility: 'visible' }, 0.01);
            tl.to(phase1Ref.current, { opacity: 1, duration: 0.04 }, 0.01);

            // Animate title characters
            tl.fromTo(`${'.phase1-title'} .split-element`,
                { y: 80, opacity: 0, rotateX: -45 },
                {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    duration: 0.04,
                    stagger: 0.002,
                    ease: dramaticEase
                },
                0.02);

            // Fade out
            tl.to(`${'.phase1-title'} .split-element`, {
                y: -40,
                opacity: 0,
                stagger: 0.001,
                duration: 0.02
            }, 0.10);
            tl.to(phase1Ref.current, { opacity: 0, duration: 0.02 }, 0.11);
            tl.to(sketchRef.current, { opacity: 0, scale: 0.98, duration: 0.01 }, 0.11);

            // ========================================
            // PHASE 2: DRAWN TO SURVIVE (0.14 - 0.26)
            // Horizontal slide from left
            // ========================================
            tl.to(lifeRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.04,
                ease: smoothEase
            }, 0.14);

            tl.set(phase2Ref.current, { visibility: 'visible' }, 0.15);
            tl.fromTo(phase2Ref.current,
                { x: -100, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.05, ease: snapEase },
                0.15);

            // Text slides in from opposite direction
            tl.fromTo('.phase2-text',
                { x: 100, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04, ease: snapEase },
                0.17);

            // Fade out with slide
            tl.to(phase2Ref.current, { x: 100, opacity: 0, duration: 0.02 }, 0.24);
            tl.to(lifeRef.current, { opacity: 0, duration: 0.02 }, 0.25);

            // ========================================
            // PHASE 3: SOMETHING CHANGED (0.28 - 0.40)
            // Clip-path wipe reveal
            // ========================================
            tl.to(evo1Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 0.04,
                ease: smoothEase
            }, 0.28);

            tl.set(phase3Ref.current, { visibility: 'visible' }, 0.29);
            tl.fromTo(phase3Ref.current,
                { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
                { clipPath: 'inset(0 0% 0 0)', duration: 0.06, ease: dramaticEase },
                0.29);

            // Wipe out
            tl.to(phase3Ref.current, {
                clipPath: 'inset(0 0 0 100%)',
                duration: 0.03
            }, 0.38);
            tl.to(evo1Ref.current, { opacity: 0, duration: 0.02 }, 0.39);

            // ========================================
            // PHASE 4: VOLUME (0.42 - 0.54)
            // Staggered line animation
            // ========================================
            tl.to(evo2Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 0.03,
                ease: smoothEase
            }, 0.42);

            tl.set(phase4Ref.current, { visibility: 'visible' }, 0.43);
            tl.fromTo('.phase4-line',
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.04,
                    stagger: 0.015,
                    ease: snapEase
                },
                0.43);

            // Image swap mid-phase
            tl.to(evo2Ref.current, { opacity: 0, duration: 0.015 }, 0.49);
            tl.to(evo3Ref.current, { opacity: 1, scale: 1, duration: 0.015 }, 0.49);

            // Fade out
            tl.to('.phase4-line', {
                y: -40,
                opacity: 0,
                stagger: 0.01,
                duration: 0.02
            }, 0.52);
            tl.to(phase4Ref.current, { opacity: 0, duration: 0.01 }, 0.53);
            tl.to(evo3Ref.current, { opacity: 0, duration: 0.01 }, 0.53);

            // ========================================
            // PHASE 5: 3D SPACE (0.56 - 0.68)
            // Massive scale-up animation
            // ========================================
            tl.to(evo4Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 0.04,
                ease: smoothEase
            }, 0.56);

            tl.set(phase5Ref.current, { visibility: 'visible' }, 0.57);
            tl.fromTo('.phase5-big',
                { scale: 0.1, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.06, ease: dramaticEase },
                0.57);

            tl.fromTo('.phase5-sub',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03, ease: snapEase },
                0.61);

            // Fade out
            tl.to(phase5Ref.current, { opacity: 0, scale: 1.1, duration: 0.02 }, 0.66);

            // ========================================
            // PHASE 6: BETWEEN WORLDS (0.70 - 0.82)
            // Alternating slide directions
            // ========================================
            tl.set(phase6Ref.current, { visibility: 'visible' }, 0.70);
            tl.to(phase6Ref.current, { opacity: 1, duration: 0.02 }, 0.70);

            // Each line slides from alternate direction
            tl.fromTo('.phase6-line-1',
                { x: -200, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04, ease: snapEase },
                0.71);
            tl.fromTo('.phase6-line-2',
                { x: 200, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04, ease: snapEase },
                0.73);
            tl.fromTo('.phase6-line-3',
                { x: -200, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.04, ease: snapEase },
                0.75);

            // Fade out with opposite directions
            tl.to('.phase6-line-1', { x: 200, opacity: 0, duration: 0.02 }, 0.80);
            tl.to('.phase6-line-2', { x: -200, opacity: 0, duration: 0.02 }, 0.80);
            tl.to('.phase6-line-3', { x: 200, opacity: 0, duration: 0.02 }, 0.80);
            tl.to(phase6Ref.current, { opacity: 0, duration: 0.01 }, 0.81);
            tl.to(evo4Ref.current, { opacity: 0, duration: 0.01 }, 0.81);

            // ========================================
            // PHASE 7: STILL BECOMING (0.84 - 0.93)
            // Elegant fade with color shift
            // ========================================
            tl.set(phase7Ref.current, { visibility: 'visible' }, 0.84);
            tl.fromTo(phase7Ref.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.03 },
                0.84);

            tl.fromTo('.phase7-quote',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03, ease: smoothEase },
                0.85);

            tl.fromTo('.phase7-text',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.03, ease: smoothEase },
                0.87);

            tl.fromTo('.phase7-final',
                { y: 20, opacity: 0, color: '#9CA3AF' },
                { y: 0, opacity: 1, color: '#F89AB1', duration: 0.03, ease: smoothEase },
                0.89);

            // Fade out
            tl.to(phase7Ref.current, { opacity: 0, y: -20, duration: 0.02 }, 0.92);

            // ========================================
            // FINALE: KEEL (0.94 - 1.0)
            // Letter bounce animation
            // ========================================
            tl.set(finaleRef.current, { visibility: 'visible' }, 0.94);
            tl.to(finaleRef.current, { opacity: 1, duration: 0.02 }, 0.94);

            tl.fromTo('.finale-letter',
                { y: 200, opacity: 0, scale: 0.5 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.03,
                    stagger: 0.008,
                    ease: "back.out(1.7)"
                },
                0.95);

            tl.fromTo('.finale-sub',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.02, ease: smoothEase },
                0.98);

            // Final flash
            tl.to(flashRef.current, { opacity: 1, duration: 0.02 }, 0.99);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[1200vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === IMAGES (Center) === */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img ref={sketchRef} src="/story/sketch.png" alt="Keel sketch - nervous strokes on paper" className="h-[55vh] w-auto object-contain" />
                    <img ref={lifeRef} src="/story/life.png" alt="Keel colored - drawn to survive" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo1Ref} src="/story/evo_1.png" alt="Keel evolving - something changed" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo2Ref} src="/story/evo_2.png" alt="Keel 3D version 1 - flat lines gained weight" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo3Ref} src="/story/evo_3.png" alt="Keel 3D version 2 - emotion became anatomy" className="absolute h-[55vh] w-auto object-contain" />
                    <img ref={evo4Ref} src="/story/evo_4.png" alt="Keel 3D final - standing in 3D space" className="absolute h-[55vh] w-auto object-contain" />
                </div>

                {/* Scroll Indicator */}
                <div ref={scrollIndicatorRef} className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-50">
                    <div className="w-[2px] h-16 bg-gradient-to-b from-transparent via-gray-300 to-transparent relative overflow-hidden rounded-full">
                        <div className="absolute w-full h-8 bg-gradient-to-b from-[#F89AB1] to-[#3FAE9B] animate-scroll-drop rounded-full" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-medium">Scroll</span>
                </div>

                {/* === PHASE 1: BORN INCOMPLETE === */}
                <div ref={phase1Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-8 md:p-12">
                    <div className="text-center pt-8 md:pt-16">
                        <p className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-gray-400 mb-6 opacity-80">
                            From Line to Life
                        </p>
                        <h2 className="phase1-title font-display text-[12vw] md:text-[10vw] leading-[0.85] text-[#F89AB1] overflow-hidden">
                            <SplitText>BORN</SplitText>
                        </h2>
                        <h2 className="phase1-title font-display text-[12vw] md:text-[10vw] leading-[0.85] text-[#F89AB1] overflow-hidden mt-2">
                            <SplitText delay={0.1}>INCOMPLETE</SplitText>
                        </h2>
                    </div>
                    <div className="text-center pb-8 md:pb-16">
                        <p className="text-sm md:text-lg text-gray-500 font-light max-w-lg mx-auto leading-relaxed">
                            At first, he existed only as lines on paper —<br />
                            <span className="text-gray-400">sharp, nervous strokes drawn late.</span>
                        </p>
                    </div>
                </div>

                {/* === PHASE 2: DRAWN TO SURVIVE === */}
                <div ref={phase2Ref} className="absolute inset-0 z-20 pointer-events-none flex items-end pb-12 md:pb-20 px-8 md:px-16">
                    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-end justify-between gap-8">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.6em] text-[#7A4A7E] mb-4">Not Cute</p>
                            <h2 className="font-display text-[14vw] md:text-[8vw] leading-[0.85] text-[#3FAE9B]">
                                DRAWN TO
                            </h2>
                            <h2 className="font-display text-[14vw] md:text-[8vw] leading-[0.85] text-[#3FAE9B]">
                                SURVIVE
                            </h2>
                        </div>
                        <div className="phase2-text text-right max-w-sm">
                            <p className="text-base md:text-xl text-gray-600 font-light leading-relaxed">
                                The torn jeans tell a story of friction.
                            </p>
                            <p className="text-base md:text-xl text-gray-500 font-light leading-relaxed mt-2">
                                His claws are <span className="text-[#F89AB1] font-medium">functional</span>, not decorative.
                            </p>
                        </div>
                    </div>
                </div>

                {/* === PHASE 3: SOMETHING CHANGED === */}
                <div ref={phase3Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center px-8 md:px-16">
                    <div className="max-w-xl">
                        <p className="text-[10px] uppercase tracking-[0.6em] text-gray-400 mb-6">Then</p>
                        <h2 className="font-display text-[16vw] md:text-[9vw] leading-[0.85] text-[#F89AB1]">
                            SOMETHING
                        </h2>
                        <h2 className="font-display text-[16vw] md:text-[9vw] leading-[0.85] text-[#3FAE9B] mt-2">
                            CHANGED
                        </h2>
                        <div className="mt-8 h-1 w-24 bg-gradient-to-r from-[#F89AB1] to-[#3FAE9B] rounded-full" />
                    </div>
                </div>

                {/* === PHASE 4: VOLUME === */}
                <div ref={phase4Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-end px-8 md:px-16">
                    <div className="text-right max-w-lg">
                        <p className="phase4-line text-[10px] uppercase tracking-[0.5em] text-[#7A4A7E] mb-8">
                            Translated into Volume
                        </p>
                        <p className="phase4-line text-2xl md:text-4xl text-gray-700 font-light leading-relaxed">
                            Flat lines gained weight.
                        </p>
                        <p className="phase4-line text-2xl md:text-4xl text-gray-600 font-light leading-relaxed mt-4">
                            Shadows became fur.
                        </p>
                        <p className="phase4-line text-2xl md:text-4xl text-gray-500 font-light leading-relaxed mt-4">
                            Emotion became <span className="text-[#3FAE9B] font-medium">anatomy</span>.
                        </p>
                    </div>
                </div>

                {/* === PHASE 5: 3D SPACE === */}
                <div ref={phase5Ref} className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center">
                    <h2 className="phase5-big font-display text-[40vw] md:text-[30vw] leading-none text-[#3FAE9B] opacity-90">
                        3D
                    </h2>
                    <p className="phase5-sub text-sm md:text-lg text-gray-500 font-light max-w-md text-center mt-4 px-8">
                        No longer trapped by the page.<br />
                        <span className="text-gray-400">His proportions stayed uncomfortable — on purpose.</span>
                    </p>
                </div>

                {/* === PHASE 6: BETWEEN WORLDS === */}
                <div ref={phase6Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center bg-white/90">
                    <div className="text-center overflow-hidden">
                        <p className="text-[10px] uppercase tracking-[0.8em] text-gray-400 mb-10">
                            Keel Exists Between
                        </p>
                        <div className="space-y-3 md:space-y-4">
                            <h3 className="phase6-line-1 font-display text-[8vw] md:text-[5vw] text-[#F89AB1] leading-none">
                                ANIMAL & HUMAN
                            </h3>
                            <h3 className="phase6-line-2 font-display text-[8vw] md:text-[5vw] text-[#3FAE9B] leading-none">
                                INSTINCT & THOUGHT
                            </h3>
                            <h3 className="phase6-line-3 font-display text-[8vw] md:text-[5vw] text-[#7A4A7E] leading-none">
                                ART & TECHNOLOGY
                            </h3>
                        </div>
                    </div>
                </div>

                {/* === PHASE 7: STILL BECOMING === */}
                <div ref={phase7Ref} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-8">
                    <div className="max-w-2xl text-center">
                        <p className="phase7-quote text-xl md:text-2xl text-gray-600 font-light italic leading-relaxed">
                            "He is not a mascot.<br />
                            He is not a hero.<br />
                            He is not finished."
                        </p>
                        <div className="phase7-text mt-10">
                            <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">
                                A character in transition — born from a sketch,<br />
                                shaped by digital space, moving forward one frame at a time.
                            </p>
                        </div>
                        <p className="phase7-final text-xs md:text-sm uppercase tracking-[0.4em] font-semibold mt-10">
                            And like his creator, Keel is still becoming.
                        </p>
                    </div>
                </div>

                {/* === FINALE: KEEL === */}
                <div ref={finaleRef} className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center bg-white">
                    <h1 className="font-display text-[30vw] md:text-[25vw] leading-none tracking-tight overflow-hidden">
                        <span className="finale-letter inline-block text-[#F89AB1]">K</span>
                        <span className="finale-letter inline-block text-[#3FAE9B]">E</span>
                        <span className="finale-letter inline-block text-[#7A4A7E]">E</span>
                        <span className="finale-letter inline-block text-[#F89AB1]">L</span>
                    </h1>
                    <p className="finale-sub text-[10px] md:text-xs uppercase tracking-[1.5em] text-gray-400 mt-6">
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
