"use client";

import { useMemo } from 'react';
import { Question } from '../types';
import { useGameStore, GamePhase } from '../store/gameStore';
import Intro from './Intro';
import PlayingScreen from './PlayingScreen';
import FinishedScreen from './Finished';

function shuffle(questions: Question[]): Question[] {
    const typed = questions
        .filter(q => q.type === 'typed')
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
    const choice = questions
        .filter(q => q.type === 'choice')
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);

    return [...typed, ...choice].sort(() => Math.random() - 0.5);
}

export default function TriviaGame({ questions }: { questions: Question[] }) {
    const phase = useGameStore(s => s.phase);
    const startGame = useGameStore(s => s.startGame);
    const restartGame = useGameStore(s => s.restartGame);

    const initialShuffled = useMemo(() => shuffle(questions), [questions]);

    const handleStart = () => startGame(shuffle(questions));
    const handleRestart = () => restartGame(shuffle(questions));

    return (
        <div className="relative w-full max-w-2xl mx-auto min-h-[500px] flex flex-col justify-center items-center">
            <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] -z-10 pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -z-10 pointer-events-none mix-blend-screen" />

            {phase === GamePhase.Intro && (
                <Intro onStart={handleStart} />
            )}

            {phase === GamePhase.Playing && (
                <PlayingScreen initialQuestions={initialShuffled} />
            )}

            {phase === GamePhase.Finished && (
                <FinishedScreen onRestart={handleRestart} />
            )}
        </div>
    );
}
