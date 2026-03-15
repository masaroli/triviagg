"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import { Play } from 'lucide-react';

gsap.registerPlugin(useGSAP);

interface IntroProps {
    onStart: () => void;
}

export default function Intro({ onStart }: IntroProps) {
    const introRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();
        tl.fromTo(
            '.intro-elem',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power4.out' })
            .fromTo('.intro-button', { y: -20, opacity: 0 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }, "-=0.5");

        gsap.to('.hero-icon', {
            y: -10,
            duration: 1,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut'
        });
    }, { scope: introRef });

    const handleStart = () => {
        gsap.to('.intro-elem', {
            opacity: 0, y: -20, stagger: 0.05, duration: 0.4,
            onComplete: onStart
        });
    };

    return (
        <div ref={introRef} className="flex flex-col items-center text-center w-full z-10 p-8 glass-panel rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
            <div className="hero-icon mb-8 w-1/2 max-w-[280px]">
                <Image
                    src="/barassi-logo.svg"
                    alt="Barassi Logo"
                    width={415}
                    height={528}
                    priority
                    className="w-full h-auto object-contain drop-shadow-2xl animate-float"
                />
            </div>
            <h1 className="intro-elem opacity-0 text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-400 mb-4 tracking-tight">
                ¡AHORA NO CAIGO!
            </h1>
            <p className="intro-elem opacity-0 mb-10 text-lg md:text-xl max-w-md font-medium">
                Demostrá cuánto sabés sobre Cultura, historia, geografía y más!
            </p>
            <button
                onClick={handleStart}
                className="intro-button opacity-0 group relative flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xl px-10 py-5 rounded-full transition-all duration-300 shadow-[0_0_40px_-10px_rgba(6,182,212,0.6)] hover:shadow-[0_0_60px_-15px_rgba(6,182,212,0.8)] hover:scale-105 overflow-hidden"
            >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
                <span className="relative z-10">Jugar Ahora</span>
                <Play className="relative z-10 w-6 h-6 fill-white" />
            </button>
        </div>
    );
}
