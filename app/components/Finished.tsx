"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

gsap.registerPlugin(useGSAP);

interface FinishedScreenProps {
    onRestart: () => void;
}

export default function FinishedScreen({ onRestart }: FinishedScreenProps) {
    const finishedRef    = useRef<HTMLDivElement>(null);
    const score          = useGameStore(s => s.finalScore);
    const totalQuestions = useGameStore(s => s.questions.length);

    useGSAP(() => {
        gsap.fromTo(
            '.finish-elem',
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'elastic.out(1, 0.5)' }
        );

        if (score > totalQuestions / 2) {
            const end = Date.now() + 2 * 1000;
            const colors = ['#43BEE5', '#ffffff', '#FADA5E'];

            (function frame() {
                confetti({
                    particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: colors
                });
                confetti({
                    particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: colors
                });
                if (Date.now() < end) requestAnimationFrame(frame);
            }());
        } else {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        }
    }, { scope: finishedRef });

    const handleRestart = () => {
        gsap.to('.finish-elem', {
            opacity: 0, scale: 0.9, duration: 0.4, stagger: 0.05,
            onComplete: onRestart
        });
    };

    return (
        <div ref={finishedRef} className="flex flex-col items-center text-center w-full z-10 p-10 glass-panel rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none" />
            <div className="finish-elem opacity-0 bg-gradient-to-br from-yellow-400 to-orange-500 p-5 rounded-full mb-6 shadow-[0_0_40px_-5px_rgba(250,218,94,0.6)]">
                <Trophy className="w-14 h-14 text-white" />
            </div>
            <h2 className="finish-elem opacity-0 text-4xl font-extrabold text-white mb-2 tracking-tight">
                ¡Trivia completada!
            </h2>
            <p className="finish-elem opacity-0 text-slate-400 mb-8 font-medium">
                Aquí están tus resultados
            </p>

            <div className="finish-elem opacity-0 bg-slate-900/80 border border-slate-700/50 rounded-3xl p-8 mb-10 w-full max-w-sm flex flex-col items-center gap-2 shadow-inner">
                <span className="text-slate-400 uppercase tracking-widest text-sm font-bold">Puntuación</span>
                <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                        {score}
                    </span>
                    <span className="text-2xl text-slate-500 font-bold">/ {totalQuestions}</span>
                </div>

                <div className="mt-4 text-center">
                    {score === totalQuestions ? (
                        <span className="text-emerald-400 font-bold text-lg">¡Impresionante! Puntaje Perfecto. 🇦🇷</span>
                    ) : score >= totalQuestions * 0.7 ? (
                        <span className="text-cyan-400 font-bold text-lg">¡Muy buen trabajo! 🧉</span>
                    ) : (
                        <span className="text-amber-400 font-bold text-lg">Buen intento, hay que seguir repasando. 🤓</span>
                    )}
                </div>
            </div>

            <button
                onClick={handleRestart}
                className="finish-elem opacity-0 group flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 hover:border-slate-400 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 w-full max-w-sm"
            >
                <RotateCcw className="w-5 h-5 group-hover:-rotate-90 transition-transform duration-500" />
                Jugar de nuevo
            </button>
        </div>
    );
}
