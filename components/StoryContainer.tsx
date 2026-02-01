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

            // Smooth easing for cinematic feel
            const smoothIn = "power2.out";
            const smoothOut = "power2.in";
            const dramatic = "power3.out";

            // Initialize all hidden
            gsap.set([sec1Ref.current, sec2Ref.current, sec3Ref.current, sec4Ref.current, sec5Ref.current, sec6Ref.current, sec7Ref.current], { opacity: 0 });
            gsap.set(flashRef.current, { opacity: 0 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.8, // Smoother scrub
                    onUpdate: (self) => {
                        if (self.progress > 0.995 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ================================================
            // SECTION 1: BORN INCOMPLETE (0.00 - 0.15)
            // Cinematic title reveal
            // ================================================

            // Fade in section
            tl.to(sec1Ref.current, { opacity: 1, duration: 0.025, ease: smoothIn }, 0);

            // Words reveal with overlap for flow
            tl.fromTo('.s1-word1',
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.05, ease: dramatic },
                0.01);

            tl.fromTo('.s1-word2',
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.05, ease: dramatic },
                0.025); // Overlapped start for flow

            tl.fromTo('.s1-sub',
                { opacity: 0 },
                { opacity: 1, duration: 0.03, ease: smoothIn },
                0.06);

            // Smooth crossfade to next section
            tl.to('.s1-word1, .s1-word2', { y: -60, opacity: 0, duration: 0.03, ease: smoothOut }, 0.12);
            tl.to('.s1-sub', { opacity: 0, duration: 0.02 }, 0.13);
            tl.to(sec1Ref.current, { opacity: 0, duration: 0.02 }, 0.14);

            // ================================================
            // SECTION 2: SKETCH (0.14 - 0.28)
            // Image hero with floating text
            // ================================================

            // Crossfade in (overlaps with sec1 fade out)
            tl.to(sec2Ref.current, { opacity: 1, duration: 0.03, ease: smoothIn }, 0.13);

            tl.fromTo('.s2-img',
                { scale: 1.15, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.05, ease: dramatic },
                0.14);

            tl.fromTo('.s2-text',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 0.9, duration: 0.04, ease: smoothIn },
                0.18);

            // Smooth out
            tl.to('.s2-img', { scale: 0.95, opacity: 0, duration: 0.03, ease: smoothOut }, 0.25);
            tl.to('.s2-text', { opacity: 0, duration: 0.02 }, 0.26);
            tl.to(sec2Ref.current, { opacity: 0, duration: 0.02 }, 0.27);

            // ================================================
            // SECTION 3: MARQUEE (0.27 - 0.42)
            // Horizontal scroll with life image
            // ================================================

            tl.to(sec3Ref.current, { opacity: 1, duration: 0.03, ease: smoothIn }, 0.26);

            // Continuous marquee motion
            tl.fromTo('.s3-marquee',
                { x: '80%' },
                { x: '-80%', duration: 0.14, ease: "none" },
                0.27);

            // Image fades in center (delayed for drama)
            tl.fromTo('.s3-img',
                { opacity: 0, scale: 0.92 },
                { opacity: 1, scale: 1, duration: 0.04, ease: dramatic },
                0.30);

            tl.fromTo('.s3-sub',
                { opacity: 0 },
                { opacity: 1, duration: 0.025 },
                0.35);

            // Smooth crossfade
            tl.to('.s3-img', { opacity: 0, scale: 0.95, duration: 0.025, ease: smoothOut }, 0.39);
            tl.to('.s3-sub', { opacity: 0, duration: 0.015 }, 0.40);
            tl.to(sec3Ref.current, { opacity: 0, duration: 0.02 }, 0.41);

            // ================================================
            // SECTION 4: EVO SEQUENCE (0.41 - 0.58)
            // Smooth image morphing with text
            // ================================================

            tl.to(sec4Ref.current, { opacity: 1, duration: 0.03, ease: smoothIn }, 0.40);

            // Title wipes in
            tl.fromTo('.s4-title',
                { clipPath: 'inset(0 100% 0 0)' },
                { clipPath: 'inset(0 0% 0 0)', duration: 0.05, ease: smoothIn },
                0.41);

            // Smooth evo crossfades (not abrupt cuts)
            tl.to('.s4-evo1', { opacity: 1, duration: 0.025 }, 0.42);
            tl.to('.s4-evo1', { opacity: 0, duration: 0.02 }, 0.47);
            tl.to('.s4-evo2', { opacity: 1, duration: 0.02 }, 0.46); // Overlap for blend
            tl.to('.s4-evo2', { opacity: 0, duration: 0.02 }, 0.51);
            tl.to('.s4-evo3', { opacity: 1, duration: 0.02 }, 0.50); // Overlap

            // Lines stagger with flow
            tl.fromTo('.s4-line',
                { x: -25, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.025, stagger: 0.018, ease: smoothIn },
                0.46);

            // Smooth out
            tl.to('.s4-title', { opacity: 0, duration: 0.02 }, 0.55);
            tl.to('.s4-evo3', { opacity: 0, duration: 0.02 }, 0.56);
            tl.to('.s4-line', { opacity: 0, duration: 0.015, stagger: 0.008 }, 0.55);
            tl.to(sec4Ref.current, { opacity: 0, duration: 0.02 }, 0.57);

            // ================================================
            // SECTION 5: 3D GIANT (0.57 - 0.75)
            // Massive typography with final evo
            // ================================================

            tl.to(sec5Ref.current, { opacity: 1, duration: 0.03, ease: smoothIn }, 0.56);

            // Image and 3D text enter together
            tl.fromTo('.s5-img',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.04, ease: dramatic },
                0.57);

            tl.fromTo('.s5-big',
                { scale: 2.5, opacity: 0 },
                { scale: 1, opacity: 0.12, duration: 0.06, ease: dramatic },
                0.58);

            // Dichotomies flow in with rhythm
            tl.fromTo('.s5-d1', { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: smoothIn }, 0.64);
            tl.fromTo('.s5-d2', { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: smoothIn }, 0.66);
            tl.fromTo('.s5-d3', { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.03, ease: smoothIn }, 0.68);

            // Smooth crossfade
            tl.to('.s5-big', { scale: 0.9, opacity: 0, duration: 0.025, ease: smoothOut }, 0.72);
            tl.to('.s5-img', { opacity: 0, duration: 0.02 }, 0.73);
            tl.to(['.s5-d1', '.s5-d2', '.s5-d3'], { opacity: 0, duration: 0.015 }, 0.73);
            tl.to(sec5Ref.current, { opacity: 0, duration: 0.02 }, 0.74);

            // ================================================
            // SECTION 6: MANIFESTO (0.74 - 0.88)
            // Poetic text flow
            // ================================================

            tl.to(sec6Ref.current, { opacity: 1, duration: 0.03, ease: smoothIn }, 0.73);

            // Words breathe in with rhythm
            tl.fromTo('.s6-q1', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.035, ease: smoothIn }, 0.75);
            tl.fromTo('.s6-q2', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.035, ease: smoothIn }, 0.78);
            tl.fromTo('.s6-q3', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.035, ease: smoothIn }, 0.81);

            // Final line with color morph
            tl.fromTo('.s6-final',
                { opacity: 0, letterSpacing: '0.2em' },
                { opacity: 1, letterSpacing: '0.5em', color: '#F89AB1', duration: 0.04, ease: smoothIn },
                0.84);

            // Smooth fade to finale
            tl.to(sec6Ref.current, { opacity: 0, y: -25, duration: 0.025, ease: smoothOut }, 0.87);

            // ================================================
            // SECTION 7: FINALE (0.87 - 1.0)
            // Letters drop dramatically
            // ================================================

            tl.to(sec7Ref.current, { opacity: 1, duration: 0.025, ease: smoothIn }, 0.86);

            // Letters drop with elegant timing
            tl.fromTo('.s7-k',
                { y: -200, rotation: -15, opacity: 0 },
                { y: 0, rotation: 0, opacity: 1, duration: 0.035, ease: "back.out(1.1)" },
                0.88);
            tl.fromTo('.s7-e1',
                { y: 200, rotation: 15, opacity: 0 },
                { y: 0, rotation: 0, opacity: 1, duration: 0.035, ease: "back.out(1.1)" },
                0.90);
            tl.fromTo('.s7-e2',
                { y: -200, rotation: -15, opacity: 0 },
                { y: 0, rotation: 0, opacity: 1, duration: 0.035, ease: "back.out(1.1)" },
                0.92);
            tl.fromTo('.s7-l',
                { y: 200, rotation: 15, opacity: 0 },
                { y: 0, rotation: 0, opacity: 1, duration: 0.035, ease: "back.out(1.1)" },
                0.94);

            tl.fromTo('.s7-sub', { opacity: 0 }, { opacity: 1, duration: 0.025, ease: smoothIn }, 0.96);

            // Smooth flash to 3D
            tl.to(flashRef.current, { opacity: 1, duration: 0.03, ease: smoothIn }, 0.98);

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[550vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden">

                {/* === SECTION 1: BORN INCOMPLETE === */}
                <div ref={sec1Ref} className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#fafafa]">
                    <div className="text-center overflow-hidden">
                        <h1 className="s1-word1 font-display text-[18vw] md:text-[14vw] leading-[0.85] text-[#F89AB1]">
                            BORN
                        </h1>
                        <h1 className="s1-word2 font-display text-[18vw] md:text-[14vw] leading-[0.85] text-[#3FAE9B] -mt-1 md:-mt-2">
                            INCOMPLETE
                        </h1>
                    </div>
                    <p className="s1-sub text-[9px] md:text-[11px] uppercase tracking-[0.7em] text-gray-400 mt-6 md:mt-8">
                        From Line to Life
                    </p>
                </div>

                {/* === SECTION 2: SKETCH === */}
                <div ref={sec2Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-[#fafafa]">
                    <img
                        src="/story/sketch.png"
                        alt="Keel sketch"
                        className="s2-img h-[52vh] w-auto object-contain"
                    />
                    <div className="s2-text absolute bottom-14 md:bottom-20 left-1/2 -translate-x-1/2 text-center">
                        <p className="text-sm md:text-base text-gray-500 font-light italic">
                            "Sharp, nervous strokes drawn late"
                        </p>
                    </div>
                </div>

                {/* === SECTION 3: MARQUEE === */}
                <div ref={sec3Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-[#fafafa] overflow-hidden">
                    <div className="s3-marquee absolute whitespace-nowrap pointer-events-none">
                        <span className="font-display text-[22vw] md:text-[16vw] text-[#3FAE9B]/15 tracking-tight">
                            DRAWN TO SURVIVE • DRAWN TO SURVIVE • DRAWN TO SURVIVE •
                        </span>
                    </div>
                    <img
                        src="/story/life.png"
                        alt="Keel colored"
                        className="s3-img relative z-10 h-[48vh] w-auto object-contain"
                    />
                    <p className="s3-sub absolute bottom-10 md:bottom-14 text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-[#7A4A7E]">
                        Not cute — functional claws
                    </p>
                </div>

                {/* === SECTION 4: EVO SEQUENCE === */}
                <div ref={sec4Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-[#fafafa]">
                    <h2 className="s4-title absolute top-12 md:top-16 left-6 md:left-12 font-display text-[9vw] md:text-[5.5vw] leading-[0.9]">
                        <span className="text-[#F89AB1]">SOMETHING</span><br />
                        <span className="text-[#3FAE9B]">CHANGED</span>
                    </h2>

                    <img src="/story/evo_1.png" alt="Evo 1" className="s4-evo1 absolute h-[42vh] object-contain opacity-0" />
                    <img src="/story/evo_2.png" alt="Evo 2" className="s4-evo2 absolute h-[42vh] object-contain opacity-0" />
                    <img src="/story/evo_3.png" alt="Evo 3" className="s4-evo3 absolute h-[42vh] object-contain opacity-0" />

                    <div className="absolute right-6 md:right-12 bottom-14 md:bottom-20 text-right max-w-xs">
                        <p className="s4-line text-sm md:text-base text-gray-600 font-light">Flat lines gained weight.</p>
                        <p className="s4-line text-sm md:text-base text-gray-500 font-light mt-1">Shadows became fur.</p>
                        <p className="s4-line text-sm md:text-base text-[#3FAE9B] font-light mt-1">Emotion became anatomy.</p>
                    </div>
                </div>

                {/* === SECTION 5: 3D GIANT === */}
                <div ref={sec5Ref} className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#fafafa]">
                    <h2 className="s5-big absolute font-display text-[55vw] md:text-[40vw] leading-none text-[#3FAE9B] pointer-events-none">
                        3D
                    </h2>

                    <img
                        src="/story/evo_4.png"
                        alt="Keel 3D final"
                        className="s5-img relative z-10 h-[42vh] object-contain"
                    />

                    <div className="absolute bottom-12 md:bottom-16 space-y-1 text-center">
                        <p className="text-[7px] md:text-[9px] uppercase tracking-[0.5em] text-gray-400 mb-2">Between Worlds</p>
                        <p className="s5-d1 font-display text-[3.5vw] md:text-[2.2vw] text-[#F89AB1]">ANIMAL & HUMAN</p>
                        <p className="s5-d2 font-display text-[3.5vw] md:text-[2.2vw] text-[#3FAE9B]">INSTINCT & THOUGHT</p>
                        <p className="s5-d3 font-display text-[3.5vw] md:text-[2.2vw] text-[#7A4A7E]">ART & TECHNOLOGY</p>
                    </div>
                </div>

                {/* === SECTION 6: MANIFESTO === */}
                <div ref={sec6Ref} className="absolute inset-0 z-10 flex items-center justify-center bg-white">
                    <div className="max-w-lg text-center px-6">
                        <p className="s6-q1 text-lg md:text-xl text-gray-600 font-light">He is not a mascot.</p>
                        <p className="s6-q2 text-lg md:text-xl text-gray-500 font-light mt-2 md:mt-3">He is not a hero.</p>
                        <p className="s6-q3 text-lg md:text-xl text-gray-400 font-light mt-2 md:mt-3">He is not finished.</p>
                        <p className="s6-final text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-medium text-gray-400 mt-8 md:mt-10">
                            Still becoming
                        </p>
                    </div>
                </div>

                {/* === SECTION 7: FINALE === */}
                <div ref={sec7Ref} className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white overflow-hidden">
                    <div className="flex">
                        <span className="s7-k font-display text-[20vw] md:text-[16vw] text-[#F89AB1] leading-none">K</span>
                        <span className="s7-e1 font-display text-[20vw] md:text-[16vw] text-[#3FAE9B] leading-none">E</span>
                        <span className="s7-e2 font-display text-[20vw] md:text-[16vw] text-[#7A4A7E] leading-none">E</span>
                        <span className="s7-l font-display text-[20vw] md:text-[16vw] text-[#F89AB1] leading-none">L</span>
                    </div>
                    <p className="s7-sub text-[8px] md:text-[10px] uppercase tracking-[1em] text-gray-400 mt-3 md:mt-4">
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
