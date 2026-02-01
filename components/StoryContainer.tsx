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

    // Section refs
    const sec1Ref = useRef<HTMLDivElement>(null);
    const sec2Ref = useRef<HTMLDivElement>(null);
    const sec3Ref = useRef<HTMLDivElement>(null);
    const sec4Ref = useRef<HTMLDivElement>(null);
    const sec5Ref = useRef<HTMLDivElement>(null);
    const sec6Ref = useRef<HTMLDivElement>(null);
    const sec7Ref = useRef<HTMLDivElement>(null);
    const flashRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const container = containerRef.current;
            if (!container) return;

            // Hide all sections initially
            gsap.set([sec1Ref.current, sec2Ref.current, sec3Ref.current, sec4Ref.current, sec5Ref.current, sec6Ref.current, sec7Ref.current], { opacity: 0 });
            gsap.set(flashRef.current, { opacity: 0 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1,
                    onUpdate: (self) => {
                        if (self.progress > 0.995 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ================================================
            // SECTION 1: "BORN INCOMPLETE" (0 - 0.14)
            // Huge text intro - cinematic reveal
            // ================================================
            tl.to(sec1Ref.current, { opacity: 1, duration: 0.02 }, 0);

            // Title reveals with scale
            tl.fromTo('.s1-word1',
                { y: 200, opacity: 0, scale: 1.5 },
                { y: 0, opacity: 1, scale: 1, duration: 0.04 },
                0.01);
            tl.fromTo('.s1-word2',
                { y: 200, opacity: 0, scale: 1.5 },
                { y: 0, opacity: 1, scale: 1, duration: 0.04 },
                0.03);

            // Subtitle fades in
            tl.fromTo('.s1-sub',
                { opacity: 0 },
                { opacity: 1, duration: 0.02 },
                0.06);

            // Exit
            tl.to('.s1-word1', { y: -100, opacity: 0, duration: 0.02 }, 0.11);
            tl.to('.s1-word2', { y: -100, opacity: 0, duration: 0.02 }, 0.12);
            tl.to('.s1-sub', { opacity: 0, duration: 0.01 }, 0.12);
            tl.to(sec1Ref.current, { opacity: 0, duration: 0.01 }, 0.13);

            // ================================================
            // SECTION 2: SKETCH + FLOATING TEXT (0.14 - 0.28)
            // Image hero with subtle text
            // ================================================
            tl.to(sec2Ref.current, { opacity: 1, duration: 0.02 }, 0.14);

            // Image parallax in
            tl.fromTo('.s2-img',
                { scale: 1.2, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.04 },
                0.14);

            // Floating text appears
            tl.fromTo('.s2-text',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 0.9, duration: 0.03 },
                0.17);

            // Exit
            tl.to('.s2-img', { scale: 0.95, opacity: 0, duration: 0.02 }, 0.26);
            tl.to('.s2-text', { y: -30, opacity: 0, duration: 0.02 }, 0.26);
            tl.to(sec2Ref.current, { opacity: 0, duration: 0.01 }, 0.27);

            // ================================================
            // SECTION 3: MARQUEE "DRAWN TO SURVIVE" (0.28 - 0.42)
            // Horizontal scrolling text
            // ================================================
            tl.to(sec3Ref.current, { opacity: 1, duration: 0.02 }, 0.28);

            // Marquee moves horizontally
            tl.fromTo('.s3-marquee',
                { x: '100%' },
                { x: '-100%', duration: 0.12 },
                0.28);

            // Life image fades in center
            tl.fromTo('.s3-img',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.04 },
                0.30);

            // Small text
            tl.fromTo('.s3-sub',
                { opacity: 0 },
                { opacity: 1, duration: 0.02 },
                0.34);

            // Exit
            tl.to('.s3-img', { opacity: 0, duration: 0.02 }, 0.40);
            tl.to('.s3-sub', { opacity: 0, duration: 0.01 }, 0.40);
            tl.to(sec3Ref.current, { opacity: 0, duration: 0.01 }, 0.41);

            // ================================================
            // SECTION 4: EVO SEQUENCE + TEXT (0.42 - 0.58)
            // Image morphs through evolutions
            // ================================================
            tl.to(sec4Ref.current, { opacity: 1, duration: 0.02 }, 0.42);

            // "SOMETHING CHANGED" text
            tl.fromTo('.s4-title',
                { clipPath: 'inset(0 100% 0 0)' },
                { clipPath: 'inset(0 0% 0 0)', duration: 0.04 },
                0.42);

            // Evo images sequence
            tl.fromTo('.s4-evo1', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.43);
            tl.to('.s4-evo1', { opacity: 0, duration: 0.01 }, 0.48);
            tl.fromTo('.s4-evo2', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.48);
            tl.to('.s4-evo2', { opacity: 0, duration: 0.01 }, 0.52);
            tl.fromTo('.s4-evo3', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.52);

            // Poetic lines
            tl.fromTo('.s4-line',
                { x: -30, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.02, stagger: 0.015 },
                0.46);

            // Exit
            tl.to('.s4-title', { opacity: 0, duration: 0.01 }, 0.56);
            tl.to('.s4-evo3', { opacity: 0, duration: 0.01 }, 0.56);
            tl.to('.s4-line', { opacity: 0, duration: 0.01 }, 0.56);
            tl.to(sec4Ref.current, { opacity: 0, duration: 0.01 }, 0.57);

            // ================================================
            // SECTION 5: GIANT "3D" + EVO4 (0.58 - 0.74)
            // Massive rotating typography with final evolution
            // ================================================
            tl.to(sec5Ref.current, { opacity: 1, duration: 0.02 }, 0.58);

            // Evo4 fades in
            tl.fromTo('.s5-img',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.03 },
                0.58);

            // Giant 3D appears with rotation
            tl.fromTo('.s5-big',
                { scale: 3, rotation: -20, opacity: 0 },
                { scale: 1, rotation: 0, opacity: 0.15, duration: 0.06 },
                0.59);

            // Dichotomies
            tl.fromTo('.s5-d1', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.025 }, 0.64);
            tl.fromTo('.s5-d2', { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.025 }, 0.66);
            tl.fromTo('.s5-d3', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.025 }, 0.68);

            // Exit
            tl.to('.s5-big', { scale: 0.8, opacity: 0, duration: 0.02 }, 0.72);
            tl.to('.s5-img', { opacity: 0, duration: 0.01 }, 0.72);
            tl.to(['.s5-d1', '.s5-d2', '.s5-d3'], { opacity: 0, duration: 0.01 }, 0.72);
            tl.to(sec5Ref.current, { opacity: 0, duration: 0.01 }, 0.73);

            // ================================================
            // SECTION 6: MANIFESTO (0.74 - 0.88)
            // Words flow through like poetry
            // ================================================
            tl.to(sec6Ref.current, { opacity: 1, duration: 0.02 }, 0.74);

            tl.fromTo('.s6-q1', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.03 }, 0.75);
            tl.fromTo('.s6-q2', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.03 }, 0.78);
            tl.fromTo('.s6-q3', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.03 }, 0.81);
            tl.fromTo('.s6-final',
                { opacity: 0, letterSpacing: '0.1em' },
                { opacity: 1, letterSpacing: '0.6em', color: '#F89AB1', duration: 0.03 },
                0.84);

            // Exit
            tl.to(sec6Ref.current, { opacity: 0, y: -30, duration: 0.02 }, 0.87);

            // ================================================
            // SECTION 7: FINALE "KEEL" (0.88 - 1.0)
            // Letters drop in dramatically
            // ================================================
            tl.to(sec7Ref.current, { opacity: 1, duration: 0.02 }, 0.88);

            tl.fromTo('.s7-k', { y: -300, rotation: -30, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.03, ease: "back.out(1.2)" }, 0.89);
            tl.fromTo('.s7-e1', { y: 300, rotation: 30, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.03, ease: "back.out(1.2)" }, 0.91);
            tl.fromTo('.s7-e2', { y: -300, rotation: -30, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.03, ease: "back.out(1.2)" }, 0.93);
            tl.fromTo('.s7-l', { y: 300, rotation: 30, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.03, ease: "back.out(1.2)" }, 0.95);

            tl.fromTo('.s7-sub', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.97);

            // Flash
            tl.to(flashRef.current, { opacity: 1, duration: 0.02 }, 0.99);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[600vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === SECTION 1: BORN INCOMPLETE === */}
                <div ref={sec1Ref} className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#fafafa]">
                    <div className="text-center overflow-hidden">
                        <h1 className="s1-word1 font-display text-[20vw] md:text-[15vw] leading-[0.85] text-[#F89AB1]">
                            BORN
                        </h1>
                        <h1 className="s1-word2 font-display text-[20vw] md:text-[15vw] leading-[0.85] text-[#3FAE9B] -mt-2">
                            INCOMPLETE
                        </h1>
                    </div>
                    <p className="s1-sub text-[10px] md:text-xs uppercase tracking-[0.8em] text-gray-400 mt-8">
                        From Line to Life
                    </p>
                </div>

                {/* === SECTION 2: SKETCH + FLOATING TEXT === */}
                <div ref={sec2Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-[#fafafa]">
                    <img
                        src="/story/sketch.png"
                        alt="Keel sketch"
                        className="s2-img h-[55vh] w-auto object-contain"
                    />
                    <div className="s2-text absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
                        <p className="text-sm md:text-base text-gray-500 font-light italic">
                            "Lines on paper — sharp, nervous strokes"
                        </p>
                    </div>
                </div>

                {/* === SECTION 3: MARQUEE + LIFE === */}
                <div ref={sec3Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-[#fafafa] overflow-hidden">
                    {/* Horizontal Marquee */}
                    <div className="s3-marquee absolute whitespace-nowrap">
                        <span className="font-display text-[25vw] md:text-[18vw] text-[#3FAE9B]/20">
                            DRAWN TO SURVIVE • DRAWN TO SURVIVE • DRAWN TO SURVIVE •
                        </span>
                    </div>
                    {/* Centered Image */}
                    <img
                        src="/story/life.png"
                        alt="Keel colored"
                        className="s3-img relative z-10 h-[50vh] w-auto object-contain"
                    />
                    {/* Small text */}
                    <p className="s3-sub absolute bottom-12 text-[9px] uppercase tracking-[0.5em] text-[#7A4A7E]">
                        Not cute. Functional claws.
                    </p>
                </div>

                {/* === SECTION 4: EVO SEQUENCE === */}
                <div ref={sec4Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-[#fafafa]">
                    {/* Title */}
                    <h2 className="s4-title absolute top-16 left-8 md:left-16 font-display text-[10vw] md:text-[6vw] leading-none">
                        <span className="text-[#F89AB1]">SOMETHING</span><br />
                        <span className="text-[#3FAE9B]">CHANGED</span>
                    </h2>

                    {/* Evo images stacked */}
                    <img src="/story/evo_1.png" alt="Evo 1" className="s4-evo1 absolute h-[45vh] object-contain" />
                    <img src="/story/evo_2.png" alt="Evo 2" className="s4-evo2 absolute h-[45vh] object-contain" />
                    <img src="/story/evo_3.png" alt="Evo 3" className="s4-evo3 absolute h-[45vh] object-contain" />

                    {/* Poetic lines */}
                    <div className="absolute right-8 md:right-16 bottom-20 text-right">
                        <p className="s4-line text-base md:text-lg text-gray-600 font-light">Flat lines gained weight.</p>
                        <p className="s4-line text-base md:text-lg text-gray-500 font-light mt-1">Shadows became fur.</p>
                        <p className="s4-line text-base md:text-lg text-[#3FAE9B] font-light mt-1">Emotion became anatomy.</p>
                    </div>
                </div>

                {/* === SECTION 5: 3D GIANT + EVO4 === */}
                <div ref={sec5Ref} className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#fafafa]">
                    {/* Giant 3D text behind */}
                    <h2 className="s5-big absolute font-display text-[60vw] md:text-[45vw] leading-none text-[#3FAE9B]">
                        3D
                    </h2>

                    {/* Evo4 image */}
                    <img
                        src="/story/evo_4.png"
                        alt="Keel 3D final"
                        className="s5-img relative z-10 h-[45vh] object-contain"
                    />

                    {/* Dichotomies */}
                    <div className="absolute bottom-16 space-y-1 text-center">
                        <p className="text-[8px] uppercase tracking-[0.5em] text-gray-400 mb-2">Between Worlds</p>
                        <p className="s5-d1 font-display text-[4vw] md:text-[2.5vw] text-[#F89AB1]">ANIMAL & HUMAN</p>
                        <p className="s5-d2 font-display text-[4vw] md:text-[2.5vw] text-[#3FAE9B]">INSTINCT & THOUGHT</p>
                        <p className="s5-d3 font-display text-[4vw] md:text-[2.5vw] text-[#7A4A7E]">ART & TECHNOLOGY</p>
                    </div>
                </div>

                {/* === SECTION 6: MANIFESTO === */}
                <div ref={sec6Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-white">
                    <div className="max-w-xl text-center px-6">
                        <p className="s6-q1 text-xl md:text-2xl text-gray-600 font-light">He is not a mascot.</p>
                        <p className="s6-q2 text-xl md:text-2xl text-gray-500 font-light mt-3">He is not a hero.</p>
                        <p className="s6-q3 text-xl md:text-2xl text-gray-400 font-light mt-3">He is not finished.</p>
                        <p className="s6-final text-[10px] uppercase tracking-[0.3em] font-medium text-gray-400 mt-10">
                            Still becoming
                        </p>
                    </div>
                </div>

                {/* === SECTION 7: FINALE === */}
                <div ref={sec7Ref} className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white overflow-hidden">
                    <div className="flex">
                        <span className="s7-k font-display text-[22vw] md:text-[18vw] text-[#F89AB1] leading-none">K</span>
                        <span className="s7-e1 font-display text-[22vw] md:text-[18vw] text-[#3FAE9B] leading-none">E</span>
                        <span className="s7-e2 font-display text-[22vw] md:text-[18vw] text-[#7A4A7E] leading-none">E</span>
                        <span className="s7-l font-display text-[22vw] md:text-[18vw] text-[#F89AB1] leading-none">L</span>
                    </div>
                    <p className="s7-sub text-[8px] md:text-[10px] uppercase tracking-[1em] text-gray-400 mt-4">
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
