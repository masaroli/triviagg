"use client";

import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import confetti from 'canvas-confetti';
import { Trophy, Play, RotateCcw, CheckCircle2, XCircle, MapPin, Timer } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export type Question = {
    id: number;
    category: string;
    question: string;
    options: string[];
    correctAnswer: string;
    difficulty: string;
};

type GameState = 'intro' | 'playing' | 'finished';

const SECONDS_PER_QUESTION = 15;

export default function TriviaGame({ questions }: { questions: Question[] }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const introRef = useRef<HTMLDivElement>(null);
    const gameRef = useRef<HTMLDivElement>(null);
    const finishedRef = useRef<HTMLDivElement>(null);

    const [gameState, setGameState] = useState<GameState>('intro');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
    const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);

    // Initialize and shuffle questions logic
    useEffect(() => {
        const shuffled = [...questions].sort(() => Math.random() - 0.5).slice(0, 10);
        setShuffledQuestions(shuffled);
    }, [questions]);

    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    // Timer logic
    useEffect(() => {
        if (gameState === 'playing' && !isAnswered && timeLeft > 0) {
            const timerId = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
            return () => clearInterval(timerId);
        } else if (timeLeft === 0 && !isAnswered && gameState === 'playing') {
            handleTimeOut();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gameState, isAnswered, timeLeft]);

    const handleTimeOut = () => {
        setIsAnswered(true);
        setSelectedAnswer(null); // No selected answer means time out

        // Shake all options or just general visual feedback
        gsap.to('.q-option', {
            x: '+=5',
            yoyo: true,
            repeat: 3,
            duration: 0.08
        });

        advanceQuestion();
    };

    const advanceQuestion = () => {
        setTimeout(() => {
            // Fade out current question
            gsap.to(['.q-header', '.q-text', '.q-option', '.q-timer'], {
                opacity: 0,
                x: 20,
                stagger: 0.05,
                duration: 0.4,
                onComplete: () => {
                    if (currentQuestionIndex < shuffledQuestions.length - 1) {
                        setCurrentQuestionIndex(prev => prev + 1);
                        setSelectedAnswer(null);
                        setIsAnswered(false);
                        setTimeLeft(SECONDS_PER_QUESTION);
                    } else {
                        setGameState('finished');
                    }
                }
            });
        }, 1500); // Wait 1.5 seconds so the user can see the correct answer
    };

    // GSAP Animations
    useGSAP(() => {
        if (gameState === 'intro') {
            const tl = gsap.timeline();
            tl.fromTo(
                '.intro-elem',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power4.out' })
                .fromTo('.intro-button', { y: -20, opacity: 0 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }, "-=0.5")

            gsap.to('.hero-icon', {
                y: -10,
                duration: 1,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut'
            });
        }

        if (gameState === 'playing' && currentQuestion) {
            const tl = gsap.timeline();
            tl.fromTo('.q-header', { y: -20, x: 0, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' })
                .fromTo('.q-timer', { scale: 0.8, x: 0, opacity: 0 }, { scale: 1, x: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.5)' }, "-=0.3")
                .fromTo('.q-text', { scale: 0.95, x: 0, opacity: 0 }, { scale: 1, x: 0, opacity: 1, duration: 0.5, ease: 'back.out(1)' }, "-=0.2")
                .fromTo('.q-option', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' }, "-=0.3");
        }

        if (gameState === 'finished') {
            gsap.fromTo(
                '.finish-elem',
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'elastic.out(1, 0.5)' }
            );

            if (score > shuffledQuestions.length / 2) {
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
        }
    }, [gameState, currentQuestionIndex]);

    const handleStart = () => {
        gsap.to('.intro-elem', {
            opacity: 0, y: -20, stagger: 0.05, duration: 0.4,
            onComplete: () => {
                setGameState('playing');
                setCurrentQuestionIndex(0);
                setScore(0);
                setTimeLeft(SECONDS_PER_QUESTION);
            }
        });
    };

    const handleAnswer = (option: string) => {
        if (isAnswered) return;

        setSelectedAnswer(option);
        setIsAnswered(true);

        const isCorrect = option === currentQuestion.correctAnswer;

        if (isCorrect) {
            setScore(prev => prev + 1);
            gsap.to(`.option-${option.replace(/[^a-zA-Z0-9]/g, '')}`, {
                scale: 1.05, duration: 0.2, yoyo: true, repeat: 1
            });
        } else {
            gsap.to(`.option-${option.replace(/[^a-zA-Z0-9]/g, '')}`, {
                x: '+=10', yoyo: true, repeat: 3, duration: 0.08
            });
        }

        advanceQuestion();
    };

    const handleRestart = () => {
        gsap.to('.finish-elem', {
            opacity: 0, scale: 0.9, duration: 0.4, stagger: 0.05,
            onComplete: () => {
                const shuffled = [...questions].sort(() => Math.random() - 0.5).slice(0, 10);
                setShuffledQuestions(shuffled);
                setGameState('playing');
                setCurrentQuestionIndex(0);
                setScore(0);
                setSelectedAnswer(null);
                setIsAnswered(false);
                setTimeLeft(SECONDS_PER_QUESTION);
            }
        });
    };

    return (
        <div ref={containerRef} className="relative w-full max-w-2xl mx-auto min-h-[500px] flex flex-col justify-center items-center">
            <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] -z-10 pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -z-10 pointer-events-none mix-blend-screen" />

            {/* Intro Screen */}
            {gameState === 'intro' && (
                <div ref={introRef} className="flex flex-col items-center text-center w-full z-10 p-8 glass-panel rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
                    <div className="hero-icon bg-gradient-to-br from-cyan-400 to-blue-600 p-4 rounded-2xl mb-6 shadow-lg shadow-cyan-500/30">
                        <MapPin className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="intro-elem opacity-0 text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-400 mb-4 tracking-tight">
                        Trivia Argentina
                    </h1>
                    <p className="intro-elem opacity-0 text-slate-300 mb-10 text-lg md:text-xl max-w-md font-medium">
                        Demostrá cuánto sabés sobre Argentina. Cultura, historia, geografía y más.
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
            )}

            {/* Playing Screen */}
            {gameState === 'playing' && currentQuestion && (
                <div ref={gameRef} className="w-full relative z-10 glass-panel border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden shadow-black/50">

                    <div className="w-full h-1.5 bg-slate-800">
                        <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500 ease-out"
                            style={{ width: `${((currentQuestionIndex) / shuffledQuestions.length) * 100}%` }}
                        />
                    </div>

                    <div className="p-6 md:p-10">
                        <div className="q-header opacity-0 flex justify-between items-center mb-6 pb-4">
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-semibold tracking-wide border border-cyan-500/30">
                                    {currentQuestion.category}
                                </span>
                                <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded-full text-xs font-medium uppercase tracking-wider hidden sm:inline-block">
                                    {currentQuestion.difficulty}
                                </span>
                            </div>
                            <div className="text-slate-400 font-medium text-sm border border-slate-700 bg-slate-800/50 px-3 py-1 rounded-full">
                                <span className="text-cyan-400 font-bold">{currentQuestionIndex + 1}</span> / {shuffledQuestions.length}
                            </div>
                        </div>

                        {/* Timer UI */}
                        <div className="q-timer opacity-0 flex items-center justify-center mb-6">
                            <div className={`flex items-center gap-2 px-5 py-2 rounded-full border-2 transition-colors duration-300 ${timeLeft <= 5 && timeLeft > 0 ? 'border-rose-500/50 bg-rose-500/10 text-rose-400' : timeLeft === 0 ? 'border-red-600 bg-red-600/20 text-red-500' : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400'}`}>
                                <Timer className={`w-5 h-5 ${timeLeft <= 5 && timeLeft > 0 ? 'animate-pulse' : ''}`} />
                                <span className="text-xl font-bold font-mono w-6 text-center">{timeLeft}</span>
                            </div>
                        </div>

                        <h2 className="q-text opacity-0 text-2xl md:text-3xl font-bold text-white mb-8 leading-snug text-center">
                            {currentQuestion.question}
                        </h2>

                        <div className="flex flex-col gap-3">
                            {currentQuestion.options.map((option, idx) => {
                                const isCorrect = option === currentQuestion.correctAnswer;
                                const isSelected = option === selectedAnswer;

                                let btnStyle = "bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-500";

                                if (isAnswered) {
                                    if (isCorrect) {
                                        // Always highlight the correct answer so they learn from it when time is out
                                        btnStyle = "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]";
                                    } else if (isSelected && !isCorrect) {
                                        btnStyle = "bg-rose-500/20 border-rose-500/50 text-rose-300";
                                    } else {
                                        btnStyle = "bg-slate-800/40 border-slate-800/50 text-slate-500 opacity-50";
                                    }
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleAnswer(option)}
                                        disabled={isAnswered}
                                        className={`q-option opacity-0 option-${option.replace(/[^a-zA-Z0-9]/g, '')} relative flex items-center justify-between w-full text-left px-6 py-4 rounded-2xl border-2 transition-all duration-300 ${!isAnswered ? 'active:scale-95' : ''} ${btnStyle}`}
                                    >
                                        <span className="text-lg font-medium pr-4">{option}</span>

                                        <div className="min-w-6 flex items-center justify-center">
                                            {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
                                            {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-400" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Finished Screen */}
            {gameState === 'finished' && (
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
                            <span className="text-2xl text-slate-500 font-bold">/ {shuffledQuestions.length}</span>
                        </div>

                        <div className="mt-4 text-center">
                            {score === shuffledQuestions.length ? (
                                <span className="text-emerald-400 font-bold text-lg">¡Impresionante! Puntaje Perfecto. 🇦🇷</span>
                            ) : score >= shuffledQuestions.length * 0.7 ? (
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
            )}
        </div>
    );
}
