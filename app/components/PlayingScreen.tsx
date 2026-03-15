"use client";

import { useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Timer } from 'lucide-react';
import { Question } from '../types';
import { useGameStore } from '../store/gameStore';
import ChoiceQuestion from './ChoiceQuestion';
import TypedQuestion from './TypedQuestion';

gsap.registerPlugin(useGSAP);

interface PlayingScreenProps {
    initialQuestions: Question[];
}

export default function PlayingScreen({ initialQuestions }: PlayingScreenProps) {
    const gameRef = useRef<HTMLDivElement>(null);

    // Store slices
    const questions      = useGameStore(s => s.questions.length > 0 ? s.questions : initialQuestions);
    const currentIndex   = useGameStore(s => s.currentIndex);
    const selectedAnswer = useGameStore(s => s.selectedAnswer);
    const typedAnswer    = useGameStore(s => s.typedAnagram);
    const isAnswered     = useGameStore(s => s.isAnswered);
    const timeLeft       = useGameStore(s => s.timeLeft);

    // Actions
    const addScore        = useGameStore(s => s.addScore);
    const selectAnswer    = useGameStore(s => s.selectAnswer);
    const setTypedAnagram = useGameStore(s => s.setTypedAnagram);
    const setIsAnswered   = useGameStore(s => s.setIsAnswered);
    const setTimeLeft     = useGameStore(s => s.setTimeLeft);
    const advanceQuestion = useGameStore(s => s.advanceQuestion);

    const currentQuestion = questions[currentIndex];

    // ─── Advance ─────────────────────────────────────────────────────────────
    const animateAndAdvance = useCallback(() => {
        setTimeout(() => {
            gsap.to(['.q-header', '.q-text', '.q-option', '.q-timer'], {
                opacity: 0,
                x: 20,
                stagger: 0.05,
                duration: 0.4,
                onComplete: advanceQuestion,
            });
        }, 1500);
    }, [advanceQuestion]);

    // ─── Typed question ───────────────────────────────────────────────────────
    const checkTypedAnswer = useCallback((typed: string, correct: string) => {
        setIsAnswered(true);
        const correctLetters = correct.replace(/\s/g, '').toUpperCase();

        if (typed === correctLetters) {
            addScore();
            gsap.to('.typed-box', { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.05 });
        } else {
            gsap.to('.typed-box', { x: '+=10', yoyo: true, repeat: 3, duration: 0.08 });
        }
        animateAndAdvance();
    }, [addScore, setIsAnswered, animateAndAdvance]);

    const handleTypedKeyPress = useCallback((key: string) => {
        if (isAnswered) return;
        if (!currentQuestion || currentQuestion.type !== 'typed') return;

        if (key === 'back') {
            setTypedAnagram(prev => prev.slice(0, -1));
            return;
        }

        const answerLetters = currentQuestion.correctAnswer.replace(/\s/g, '');

        setTypedAnagram(prev => {
            if (prev.length >= answerLetters.length) return prev;
            const nextVal = prev + key.toUpperCase();
            if (nextVal.length === answerLetters.length) {
                checkTypedAnswer(nextVal, currentQuestion.correctAnswer);
            }
            return nextVal;
        });
    }, [currentQuestion, isAnswered, checkTypedAnswer, setTypedAnagram]);

    // ─── Timeout ─────────────────────────────────────────────────────────────
    const handleTimeOut = useCallback(() => {
        setIsAnswered(true);

        if (currentQuestion.type === 'typed') {
            setTypedAnagram(currentQuestion.correctAnswer.replace(/\s/g, '').toUpperCase());
            gsap.to('.typed-box', { x: '+=5', yoyo: true, repeat: 3, duration: 0.08 });
        } else {
            selectAnswer('');
            gsap.to('.q-option', { x: '+=5', yoyo: true, repeat: 3, duration: 0.08 });
        }

        animateAndAdvance();
    }, [animateAndAdvance, currentQuestion, setIsAnswered, setTypedAnagram, selectAnswer]);

    // ─── Timer ───────────────────────────────────────────────────────────────
    useEffect(() => {
        if (!isAnswered && timeLeft > 0) {
            const id = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(id);
        } else if (timeLeft === 0 && !isAnswered) {
            setTimeout(() => handleTimeOut(), 0);
        }
    }, [isAnswered, timeLeft, handleTimeOut, setTimeLeft]);

    // ─── Physical keyboard ───────────────────────────────────────────────────
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (currentQuestion?.type === 'typed' && !isAnswered) {
                if (e.key === 'Backspace') {
                    setTypedAnagram(prev => prev.slice(0, -1));
                } else if (/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]$/.test(e.key)) {
                    handleTypedKeyPress(e.key.toLowerCase());
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentQuestion, isAnswered, handleTypedKeyPress, setTypedAnagram]);

    // ─── Entrance animation ──────────────────────────────────────────────────
    useGSAP(() => {
        if (currentQuestion) {
            const tl = gsap.timeline();
            tl.fromTo('.q-header', { y: -20, x: 0, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' })
                .fromTo('.q-timer',  { scale: 0.8, x: 0, opacity: 0 }, { scale: 1, x: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.5)' }, '-=0.3')
                .fromTo('.q-text',   { scale: 0.95, x: 0, opacity: 0 }, { scale: 1, x: 0, opacity: 1, duration: 0.5, ease: 'back.out(1)' }, '-=0.2')
                .fromTo('.q-option', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' }, '-=0.3');
        }
    }, { scope: gameRef, dependencies: [currentIndex] });

    // ─── Choice answer ───────────────────────────────────────────────────────
    const handleAnswer = (option: string) => {
        if (isAnswered) return;

        selectAnswer(option);
        setIsAnswered(true);

        const isCorrect = option === currentQuestion.correctAnswer;

        if (isCorrect) {
            addScore();
            gsap.to(`.option-${option.replace(/[^a-zA-Z0-9]/g, '')}`, { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 });
        } else {
            gsap.to(`.option-${option.replace(/[^a-zA-Z0-9]/g, '')}`, { x: '+=10', yoyo: true, repeat: 3, duration: 0.08 });
        }

        animateAndAdvance();
    };

    if (!currentQuestion) return null;

    return (
        <div ref={gameRef} className="w-full relative z-10 glass-panel border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden shadow-black/50">

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-slate-800">
                <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500 ease-out"
                    style={{ width: `${(currentIndex / questions.length) * 100}%` }}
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
                        <span className="text-cyan-400 font-bold">{currentIndex + 1}</span> / {questions.length}
                    </div>
                </div>

                <div className="q-timer opacity-0 flex items-center justify-center mb-6">
                    <div className={`flex items-center gap-2 px-5 py-2 rounded-full border-2 transition-colors duration-300 ${timeLeft <= 5 && timeLeft > 0 ? 'border-rose-500/50 bg-rose-500/10 text-rose-400' : timeLeft === 0 ? 'border-red-600 bg-red-600/20 text-red-500' : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400'}`}>
                        <Timer className={`w-5 h-5 ${timeLeft <= 5 && timeLeft > 0 ? 'animate-pulse' : ''}`} />
                        <span className="text-xl font-bold font-mono w-6 text-center">{timeLeft}</span>
                    </div>
                </div>

                <h2 className="q-text opacity-0 text-2xl md:text-3xl font-bold text-white mb-8 leading-snug text-center">
                    {currentQuestion.question}
                </h2>

                {currentQuestion.type === 'typed' ? (
                    <TypedQuestion
                        currentQuestion={currentQuestion}
                        typedAnswer={typedAnswer}
                        isAnswered={isAnswered}
                        onBackspace={() => !isAnswered && setTypedAnagram(prev => prev.slice(0, -1))}
                        onKeyPress={handleTypedKeyPress}
                    />
                ) : (
                    <ChoiceQuestion
                        currentQuestion={currentQuestion}
                        selectedAnswer={selectedAnswer}
                        isAnswered={isAnswered}
                        onAnswer={handleAnswer}
                    />
                )}
            </div>
        </div>
    );
}
