'use client';

import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryContainerProps {
    onComplete: () => void;
}

// Brand Palette
const COLORS = {
    pink: '#F89AB1',
    teal: '#3FAE9B',
    purple: '#7A4A7E',
    grayText: '#4B5563' // gray-600 approx
};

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

            // Easing constants
            const enterEase = "power2.out";
            const exitEase = "power2.in";
            const driftEase = "none";

            // Initial states (Hidden + 3D Prep)
            gsap.set([sec1Ref.current, sec2Ref.current, sec3Ref.current, sec4Ref.current, sec5Ref.current, sec6Ref.current, sec7Ref.current], {
                opacity: 0,
                perspective: 1200
            });
            gsap.set(flashRef.current, { opacity: 0 });

            // Timeline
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
            // SCENE 1: BORN INCOMPLETE (Time: 0.0 - 1.0)
            // ================================================
            tl.addLabel('scene1', 0);
            tl.to(sec1Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene1');
            tl.fromTo('.s1-word1', { y: 150, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.2, ease: "back.out(1.2)" }, 'scene1+=0.05');
            tl.fromTo('.s1-word2', { y: 150, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.2, ease: "back.out(1.2)" }, 'scene1+=0.1');
            tl.to('.s1-container', { scale: 1.05, duration: 0.7, ease: driftEase }, 'scene1+=0.15');
            tl.to(sec1Ref.current, { opacity: 0, scale: 0.95, duration: 0.15, ease: exitEase }, 'scene1+=0.85');

            // ================================================
            // SCENE 2: SKETCH (Time: 1.0 - 2.0)
            // ================================================
            tl.addLabel('scene2', 1);
            tl.to(sec2Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene2');
            tl.fromTo('.s2-img', { opacity: 0, rotateY: 15, x: 50 }, { opacity: 1, rotateY: 0, x: 0, duration: 0.2, ease: enterEase }, 'scene2+=0.05');
            tl.fromTo('.s2-text', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.2, ease: enterEase }, 'scene2+=0.1');
            tl.to('.s2-img', { rotateY: -10, scale: 1.05, duration: 0.7, ease: driftEase }, 'scene2+=0.2');
            tl.to(sec2Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene2+=0.85');

            // ================================================
            // SCENE 3: MARQUEE (Time: 2.0 - 3.0)
            // ================================================
            tl.addLabel('scene3', 2);
            tl.to(sec3Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene3');
            tl.fromTo('.s3-marquee', { x: '25%' }, { x: '-25%', duration: 1.0, ease: "none" }, 'scene3');
            tl.fromTo('.s3-img', { opacity: 0, scale: 0.8, rotateZ: -5 }, { opacity: 1, scale: 1, rotateZ: 0, duration: 0.2, ease: "back.out(1.5)" }, 'scene3+=0.1');
            tl.to('.s3-img', { rotateZ: 5, scale: 1.1, duration: 0.6, ease: driftEase }, 'scene3+=0.3');
            tl.to(sec3Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene3+=0.85');

            // ================================================
            // SCENE 4: EVO SEQUENCE (Time: 3.0 - 4.0)
            // ================================================
            tl.addLabel('scene4', 3);
            tl.to(sec4Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene4');
            tl.fromTo('.s4-title', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.2 }, 'scene4+=0.05');
            tl.fromTo('.s4-evo1', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.1 }, 'scene4+=0.1');
            tl.to('.s4-evo1', { opacity: 0, duration: 0.1 }, 'scene4+=0.3');
            tl.fromTo('.s4-evo2', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.1 }, 'scene4+=0.25');
            tl.to('.s4-evo2', { opacity: 0, duration: 0.1 }, 'scene4+=0.45');
            tl.fromTo('.s4-evo3', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.1 }, 'scene4+=0.4');
            tl.to('.s4-evo3', { scale: 1.05, duration: 0.4, ease: driftEase }, 'scene4+=0.5');
            tl.fromTo('.s4-desc', { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.2 }, 'scene4+=0.2');
            tl.to(sec4Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene4+=0.85');

            // ================================================
            // SCENE 5: 3D GIANT (Time: 4.0 - 5.0)
            // ================================================
            tl.addLabel('scene5', 4);
            tl.to(sec5Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene5');

            // 3D Text enters from sides (Clean Split)
            tl.fromTo('.s5-big-3',
                { x: -200, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.35, ease: enterEase },
                'scene5');

            tl.fromTo('.s5-big-d',
                { x: 200, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.35, ease: enterEase },
                'scene5');

            // Image - Center
            tl.fromTo('.s5-img',
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 0.25, ease: enterEase },
                'scene5+=0.1');

            // Parallax Drift: Enhanced depth
            tl.to('.s5-big-3', { x: -50, duration: 0.7, ease: driftEase }, 'scene5+=0.3');
            tl.to('.s5-big-d', { x: 50, duration: 0.7, ease: driftEase }, 'scene5+=0.3');
            tl.to('.s5-img', { y: -40, duration: 0.7, ease: driftEase }, 'scene5+=0.25');

            tl.fromTo('.s5-dicho', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, 'scene5+=0.4');
            tl.to(sec5Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene5+=0.85');

            // ================================================
            // SCENE 6: MANIFESTO (Time: 5.0 - 6.0)
            // ================================================
            tl.addLabel('scene6', 5);
            tl.to(sec6Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene6');
            tl.fromTo('.s6-line', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.08, ease: enterEase }, 'scene6+=0.1');
            tl.to('.s6-content', { y: -20, duration: 0.6, ease: driftEase }, 'scene6+=0.3');
            tl.to(sec6Ref.current, { opacity: 0, duration: 0.15, ease: exitEase }, 'scene6+=0.85');

            // ================================================
            // SCENE 7: FINALE (Time: 6.0 - 7.0)
            // ================================================
            tl.addLabel('scene7', 6);
            tl.to(sec7Ref.current, { opacity: 1, duration: 0.15, ease: enterEase }, 'scene7');

            // Single Color 3D Letters
            // They flip in from 90deg rotation
            tl.fromTo('.s7-l-char',
                { opacity: 0, rotateX: 90, y: 50 },
                { opacity: 1, rotateX: 0, y: 0, duration: 0.35, stagger: 0.05, ease: "back.out(1.5)" },
                'scene7+=0.1');

            // Hold Drift - Letters float in 3D + Subtle Rotate
            tl.to('.s7-container', { scale: 1.1, rotateX: 5, rotateZ: 2, duration: 0.6, ease: driftEase }, 'scene7+=0.4');

            tl.to(flashRef.current, { opacity: 1, duration: 0.1, ease: "power1.in" }, 'scene7+=0.9');

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="relative w-full h-[800vh] bg-[#fafafa]">
            {/* Fixed Viewport with high perspective for true 3D feel */}
            <div className="fixed inset-0 overflow-hidden perspective-[1200px]">

                {/* === SCENE 1: BORN INCOMPLETE === */}
                <div ref={sec1Ref} className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                    <div className="s1-container text-center">
                        <h1 className="s1-word1 font-display text-[15vw] leading-[0.8]" style={{ color: COLORS.pink }}>BORN</h1>
                        <h1 className="s1-word2 font-display text-[15vw] leading-[0.8]" style={{ color: COLORS.teal }}>INCOMPLETE</h1>
                        <p className="text-[10px] uppercase tracking-[0.5em] text-gray-400 mt-6">From Line to Life</p>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
                        <span className="text-[10px] uppercase tracking-widest text-gray-400">Scroll to Begin</span>
                        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gray-400 to-transparent animate-bounce-subtle"></div>
                    </div>
                </div>

                {/* === SCENE 2: SKETCH === */}
                <div ref={sec2Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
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
                    <div className="s3-marquee absolute whitespace-nowrap" style={{ willChange: 'transform' }}>
                        <span className="font-display text-[20vw] opacity-10" style={{ color: COLORS.teal }}>
                            DRAWN TO SURVIVE — NOT CUTE — FUNCTIONAL —
                        </span>
                    </div>
                    <img src="/story/life.png" alt="Life" className="s3-img relative z-10 h-[50vh] object-contain drop-shadow-xl" />
                </div>

                {/* === SCENE 4: EVO SEQUENCE === */}
                <div ref={sec4Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <div className="flex items-center justify-center gap-8 md:gap-16 w-full max-w-6xl px-6">
                        <div className="flex-1 flex justify-end relative h-[50vh]">
                            <img src="/story/evo_1.png" alt="Evo1" className="s4-evo1 absolute h-full object-contain" />
                            <img src="/story/evo_2.png" alt="Evo2" className="s4-evo2 absolute h-full object-contain" />
                            <img src="/story/evo_3.png" alt="Evo3" className="s4-evo3 absolute h-full object-contain" />
                        </div>
                        <div className="s4-desc flex-1">
                            <h2 className="s4-title text-[5vw] font-display leading-[0.9] mb-4">
                                <span style={{ color: COLORS.pink }}>SOMETHING</span><br />CHANGED
                            </h2>
                            <p className="text-lg text-gray-600 font-light">Flat lines gained weight.</p>
                            <p className="text-lg font-light" style={{ color: COLORS.teal }}>Shadows became fur.</p>
                        </div>
                    </div>
                </div>

                {/* === SCENE 5: 3D GIANT (Wide Split - Clean & Subtle) === */}
                <div ref={sec5Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-2 md:px-10">
                    <div className="flex items-center justify-between w-full max-w-[90vw]">
                        {/* 3 Left */}
                        <h2 className="s5-big-3 font-display text-[35vw] leading-none opacity-40 drop-shadow-lg" style={{ color: COLORS.teal, willChange: 'transform' }}>3</h2>

                        {/* Center Image - Pure, no mixing */}
                        <div className="relative z-20 flex flex-col items-center mx-4 md:mx-10">
                            <img
                                src="/story/evo_4.png"
                                alt="3D Character"
                                className="s5-img h-[55vh] object-contain drop-shadow-2xl"
                            />
                            <div className="s5-dicho mt-6 flex gap-8 text-[10px] uppercase tracking-widest text-gray-400">
                                <span>Animal & Human</span>
                                <span>•</span>
                                <span>Instinct & Thought</span>
                            </div>
                        </div>

                        {/* D Right */}
                        <h2 className="s5-big-d font-display text-[35vw] leading-none opacity-40 drop-shadow-lg" style={{ color: COLORS.teal, willChange: 'transform' }}>D</h2>
                    </div>
                </div>

                {/* === SCENE 6: MANIFESTO === */}
                <div ref={sec6Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none bg-white">
                    <div className="s6-content text-center max-w-2xl px-6">
                        <p className="s6-line text-2xl md:text-3xl text-gray-700 font-light mb-2">"He is not a mascot."</p>
                        <p className="s6-line text-2xl md:text-3xl text-gray-600 font-light mb-2">"He is not a hero."</p>
                        <p className="s6-line text-2xl md:text-3xl text-gray-500 font-light mb-8">"He is in transition."</p>
                        <p className="s6-line text-sm uppercase tracking-[0.3em]" style={{ color: COLORS.pink }}>Still Becoming</p>
                    </div>
                </div>

                {/* === SCENE 7: FINALE (Smooth 3D One Color - Clean) === */}
                <div ref={sec7Ref} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none bg-white">
                    <div className="s7-container flex justify-center items-center gap-1 md:gap-4 font-display text-[22vw] leading-none tracking-tighter perspective-[1000px] drop-shadow-xl" style={{ color: COLORS.teal, willChange: 'transform' }}>
                        <span className="s7-l-char block origin-center" style={{ transformStyle: 'preserve-3d' }}>K</span>
                        <span className="s7-l-char block origin-center" style={{ transformStyle: 'preserve-3d' }}>E</span>
                        <span className="s7-l-char block origin-center" style={{ transformStyle: 'preserve-3d' }}>E</span>
                        <span className="s7-l-char block origin-center" style={{ transformStyle: 'preserve-3d' }}>L</span>
                    </div>
                </div>

                <div ref={flashRef} className="absolute inset-0 bg-white z-50 pointer-events-none" />
            </div>
        </div>
    );
};

export default StoryContainer;
