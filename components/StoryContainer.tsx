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

            // Easing constants for "Cinematic Drift"
            const enterEase = "power2.out"; // Fast entry
            const exitEase = "power2.in";   // Fast exit
            const driftEase = "none";       // Linear drift (like a camera pan)

            // Initial states (Hidden + 3D Prep)
            gsap.set([sec1Ref.current, sec2Ref.current, sec3Ref.current, sec4Ref.current, sec5Ref.current, sec6Ref.current, sec7Ref.current], {
                opacity: 0,
                perspective: 1000
            });
            gsap.set(flashRef.current, { opacity: 0 });

            // Timeline mapping: 0-7 timeline time = 0-1 scroll progress
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.6, // Tighter scrub for Lando-like responsiveness
                    onUpdate: (self) => {
                        if (self.progress > 0.995 && !hasTriggered.current) {
                            hasTriggered.current = true;
                            onComplete();
                        }
                    }
                }
            });

            // ================================================
            // SCENE 1: BORN INCOMPLETE (Time: 0.0 - 1.0)
            // ================================================
            tl.addLabel('scene1', 0);

            // Enter (0.0 - 0.15)
            tl.to(sec1Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene1');
            tl.fromTo('.s1-word1', { y: 150, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.2, ease: "back.out(1.2)" }, 'scene1+=0.05');
            tl.fromTo('.s1-word2', { y: 150, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.2, ease: "back.out(1.2)" }, 'scene1+=0.1');

            // Drift (0.15 - 0.85) - Slow rotation/scale
            tl.to('.s1-container', { scale: 1.05, duration: 0.7, ease: driftEase }, 'scene1+=0.15');

            // Exit (0.85 - 1.0)
            tl.to(sec1Ref.current, { opacity: 0, scale: 0.95, duration: 0.15, ease: exitEase }, 'scene1+=0.85');


            // ================================================
            // SCENE 2: SKETCH (Time: 1.0 - 2.0)
            // ================================================
            tl.addLabel('scene2', 1);

            // Enter
            tl.to(sec2Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene2');
            tl.fromTo('.s2-img',
                { opacity: 0, rotateY: 15, x: 50 },
                { opacity: 1, rotateY: 0, x: 0, duration: 0.2, ease: enterEase },
                'scene2+=0.05');
            tl.fromTo('.s2-text', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.2, ease: enterEase }, 'scene2+=0.1');

            // Drift - 3D Pan
            tl.to('.s2-img', { rotateY: -10, scale: 1.05, duration: 0.7, ease: driftEase }, 'scene2+=0.2');

            // Exit
            tl.to(sec2Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene2+=0.85');


            // ================================================
            // SCENE 3: MARQUEE (Time: 2.0 - 3.0)
            // ================================================
            tl.addLabel('scene3', 2);

            // Enter
            tl.to(sec3Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene3');

            // Continuous Motion (Marquee) - Runs through whole scene
            tl.fromTo('.s3-marquee',
                { x: '20%' },
                { x: '-20%', duration: 1.0, ease: "none" },
                'scene3');

            // Img Pop In
            tl.fromTo('.s3-img',
                { opacity: 0, scale: 0.8, rotateZ: -5 },
                { opacity: 1, scale: 1, rotateZ: 0, duration: 0.2, ease: "back.out(1.5)" },
                'scene3+=0.1');

            // Drift
            tl.to('.s3-img', { rotateZ: 5, scale: 1.1, duration: 0.6, ease: driftEase }, 'scene3+=0.3');

            // Exit
            tl.to(sec3Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene3+=0.85');


            // ================================================
            // SCENE 4: EVO SEQUENCE (Time: 3.0 - 4.0)
            // ================================================
            tl.addLabel('scene4', 3);

            // Enter
            tl.to(sec4Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene4');
            tl.fromTo('.s4-title', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.2 }, 'scene4+=0.05');

            // Evo Morph Sequence (Fast snaps)
            tl.fromTo('.s4-evo1', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.1 }, 'scene4+=0.1');
            tl.to('.s4-evo1', { opacity: 0, duration: 0.1 }, 'scene4+=0.3');

            tl.fromTo('.s4-evo2', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.1 }, 'scene4+=0.25');
            tl.to('.s4-evo2', { opacity: 0, duration: 0.1 }, 'scene4+=0.45');

            tl.fromTo('.s4-evo3', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.1 }, 'scene4+=0.4');
            // Evo3 Holds/Drifts longer
            tl.to('.s4-evo3', { scale: 1.05, duration: 0.4, ease: driftEase }, 'scene4+=0.5');

            // Text fade in
            tl.fromTo('.s4-desc', { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.2 }, 'scene4+=0.2');

            // Exit
            tl.to(sec4Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene4+=0.85');


            // ================================================
            // SCENE 5: 3D GIANT (Time: 4.0 - 5.0)
            // ================================================
            tl.addLabel('scene5', 4);

            // Enter
            tl.to(sec5Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene5');

            // 3D Text enters HUGE from sides
            tl.fromTo('.s5-big-3',
                { x: -200, opacity: 0, rotateY: 30 },
                { x: 0, opacity: 1, rotateY: 0, duration: 0.3, ease: enterEase },
                'scene5');

            tl.fromTo('.s5-big-d',
                { x: 200, opacity: 0, rotateY: -30 },
                { x: 0, opacity: 1, rotateY: 0, duration: 0.3, ease: enterEase },
                'scene5');

            // Image enters
            tl.fromTo('.s5-img',
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.2, ease: enterEase },
                'scene5+=0.1');

            // Drift - Parallax (Text moves slower than image)
            tl.to('.s5-big-3', { x: -30, duration: 0.6, ease: driftEase }, 'scene5+=0.25');
            tl.to('.s5-big-d', { x: 30, duration: 0.6, ease: driftEase }, 'scene5+=0.25');
            tl.to('.s5-img', { y: -20, rotateY: 5, duration: 0.6, ease: driftEase }, 'scene5+=0.25');

            // Dichotomies slide
            tl.fromTo('.s5-dicho', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, 'scene5+=0.3');

            // Exit
            tl.to(sec5Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene5+=0.85');


            // ================================================
            // SCENE 6: MANIFESTO (Time: 5.0 - 6.0)
            // ================================================
            tl.addLabel('scene6', 5);

            // Enter
            tl.to(sec6Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene6');

            // Poetic lines flow
            tl.fromTo('.s6-line',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.2, stagger: 0.08, ease: enterEase },
                'scene6+=0.1');

            // Drift - subtle float
            tl.to('.s6-content', { y: -20, duration: 0.6, ease: driftEase }, 'scene6+=0.3');

            // Exit
            tl.to(sec6Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene6+=0.85');


            // ================================================
            // SCENE 7: FINALE (Time: 6.0 - 7.0)
            // ================================================
            tl.addLabel('scene7', 6);

            // Enter
            tl.to(sec7Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene7');

            // Dramatic Letters
            tl.fromTo('.s7-k', { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "back.out(1.5)" }, 'scene7+=0.1');
            tl.fromTo('.s7-e1', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "back.out(1.5)" }, 'scene7+=0.15');
            tl.fromTo('.s7-e2', { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "back.out(1.5)" }, 'scene7+=0.2');
            tl.fromTo('.s7-l', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "back.out(1.5)" }, 'scene7+=0.25');

            // Hold for impact
            tl.to('.s7-container', { scale: 1.1, duration: 0.5, ease: driftEase }, 'scene7+=0.4');

            // 3D Transition
            tl.to(flashRef.current, { opacity: 1, duration: 0.1, ease: "power1.in" }, 'scene7+=0.9');

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[800vh] bg-[#fafafa]">
            {/* Fixed Viewport */}
            <div className="fixed inset-0 overflow-hidden perspective-[1000px]">

                {/* === SCENE 1: BORN INCOMPLETE === */}
                <div ref={sec1Ref} className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                    <div className="s1-container text-center">
                        <h1 className="s1-word1 font-display text-[15vw] leading-[0.8] text-[#F89AB1]">BORN</h1>
                        <h1 className="s1-word2 font-display text-[15vw] leading-[0.8] text-[#3FAE9B]">INCOMPLETE</h1>
                        <p className="text-[10px] uppercase tracking-[0.5em] text-gray-400 mt-6">From Line to Life</p>
                    </div>
                </div>

                {/* === SCENE 2: SKETCH === */}
                <div ref={sec2Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    {/* Text Left, Image Right - No Overlap */}
                    <div className="flex items-center justify-center gap-8 md:gap-16 w-full max-w-6xl px-6">
                        <div className="s2-text flex-1 text-right">
                            <h3 className="text-2xl md:text-4xl font-display text-gray-700">SHARP LINES</h3>
                            <p className="text-sm md:text-base text-gray-500 font-light mt-2 max-w-xs ml-auto">
                                Nervous strokes drawn late,<br />when ideas refuse to sleep.
                            </p>
                        </div>
                        <div className="flex-1">
                            <img src="/story/sketch.png" alt="Sketch" className="s2-img h-[50vh] w-auto object-contain origin-center" />
                        </div>
                    </div>
                </div>

                {/* === SCENE 3: MARQUEE === */}
                <div ref={sec3Ref} className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden pointer-events-none">
                    <div className="s3-marquee absolute whitespace-nowrap">
                        <span className="font-display text-[20vw] text-[#3FAE9B]/10">
                            DRAWN TO SURVIVE — NOT CUTE — FUNCTIONAL —
                        </span>
                    </div>
                    <img src="/story/life.png" alt="Life" className="s3-img relative z-10 h-[50vh] object-contain drop-shadow-xl" />
                </div>

                {/* === SCENE 4: EVO SEQUENCE === */}
                <div ref={sec4Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <div className="flex items-center justify-center gap-8 md:gap-16 w-full max-w-6xl px-6">
                        <div className="flex-1 flex justify-end relative h-[50vh]">
                            {/* Stacked Images */}
                            <img src="/story/evo_1.png" alt="Evo1" className="s4-evo1 absolute h-full object-contain" />
                            <img src="/story/evo_2.png" alt="Evo2" className="s4-evo2 absolute h-full object-contain" />
                            <img src="/story/evo_3.png" alt="Evo3" className="s4-evo3 absolute h-full object-contain" />
                        </div>
                        <div className="s4-desc flex-1">
                            <h2 className="s4-title text-[5vw] font-display leading-[0.9] mb-4">
                                <span className="text-[#F89AB1]">SOMETHING</span><br />CHANGED
                            </h2>
                            <p className="text-lg text-gray-600 font-light">Flat lines gained weight.</p>
                            <p className="text-lg text-[#3FAE9B] font-light">Shadows became fur.</p>
                        </div>
                    </div>
                </div>

                {/* === SCENE 5: 3D GIANT === */}
                <div ref={sec5Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-4 md:px-10">
                    <div className="flex items-center justify-center w-full max-w-7xl relative">
                        {/* 3 Left */}
                        <h2 className="s5-big-3 font-display text-[45vw] text-[#3FAE9B]/30 leading-none -mr-10 md:-mr-20 z-0">3</h2>

                        {/* Center Image */}
                        <div className="relative z-10 flex flex-col items-center">
                            <img src="/story/evo_4.png" alt="3D" className="s5-img h-[55vh] object-contain drop-shadow-2xl" />
                            <div className="s5-dicho mt-6 flex gap-8 text-[10px] uppercase tracking-widest text-gray-400">
                                <span>Animal & Human</span>
                                <span>•</span>
                                <span>Instinct & Thought</span>
                            </div>
                        </div>

                        {/* D Right */}
                        <h2 className="s5-big-d font-display text-[45vw] text-[#3FAE9B]/30 leading-none -ml-10 md:-ml-20 z-0">D</h2>
                    </div>
                </div>

                {/* === SCENE 6: MANIFESTO === */}
                <div ref={sec6Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none bg-white">
                    <div className="s6-content text-center max-w-2xl px-6">
                        <p className="s6-line text-2xl md:text-3xl text-gray-700 font-light mb-2">"He is not a mascot."</p>
                        <p className="s6-line text-2xl md:text-3xl text-gray-600 font-light mb-2">"He is not a hero."</p>
                        <p className="s6-line text-2xl md:text-3xl text-gray-500 font-light mb-8">"He is in transition."</p>
                        <p className="s6-line text-sm uppercase tracking-[0.3em] text-[#F89AB1]">Still Becoming</p>
                    </div>
                </div>

                {/* === SCENE 7: FINALE === */}
                <div ref={sec7Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none bg-white">
                    <div className="s7-container flex justify-center items-center gap-1 md:gap-2 font-display text-[24vw] leading-none tracking-tighter">
                        <span className="s7-k text-[#F89AB1]">K</span>
                        <span className="s7-e1 text-[#3FAE9B]">E</span>
                        <span className="s7-e2 text-[#7A4A7E]">E</span>
                        <span className="s7-l text-[#F89AB1]">L</span>
                    </div>
                </div>

                <div ref={flashRef} className="absolute inset-0 bg-white z-50 pointer-events-none" />
            </div>
        </div>
    );
};

export default StoryContainer;
