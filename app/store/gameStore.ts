import { create } from 'zustand';
import { Question } from '../types';

// ─── Game State Enum ────────────────────────────────────────────────────────
export enum GamePhase {
    Intro = 'intro',
    Playing = 'playing',
    Finished = 'finished',
}

// ─── Store Shape ────────────────────────────────────────────────────────────
interface GameStore {
    // State
    phase: GamePhase;
    questions: Question[];
    currentIndex: number;
    score: number;
    finalScore: number;
    selectedAnswer: string | null;
    typedAnagram: string;
    isAnswered: boolean;
    timeLeft: number;

    // Actions
    startGame: (questions: Question[]) => void;
    restartGame: (questions: Question[]) => void;
    finishGame: () => void;
    advanceQuestion: () => void;
    selectAnswer: (answer: string) => void;
    setTypedAnagram: (updater: string | ((prev: string) => string)) => void;
    setIsAnswered: (value: boolean) => void;
    setTimeLeft: (value: number | ((prev: number) => number)) => void;
    addScore: () => void;
}

// ─── Store ──────────────────────────────────────────────────────────────────
export const useGameStore = create<GameStore>((set) => ({
    phase: GamePhase.Intro,
    questions: [],
    currentIndex: 0,
    score: 0,
    finalScore: 0,
    selectedAnswer: null,
    typedAnagram: '',
    isAnswered: false,
    timeLeft: 25,

    startGame: (questions) => set({
        phase: GamePhase.Playing,
        questions,
        currentIndex: 0,
        score: 0,
        finalScore: 0,
        selectedAnswer: null,
        typedAnagram: '',
        isAnswered: false,
        timeLeft: 25,
    }),

    restartGame: (questions) => set({
        phase: GamePhase.Playing,
        questions,
        currentIndex: 0,
        score: 0,
        finalScore: 0,
        selectedAnswer: null,
        typedAnagram: '',
        isAnswered: false,
        timeLeft: 25,
    }),

    finishGame: () => set((state) => ({
        phase: GamePhase.Finished,
        finalScore: state.score,
    })),

    advanceQuestion: () => set((state) => {
        const isLast = state.currentIndex >= state.questions.length - 1;
        if (isLast) {
            return { phase: GamePhase.Finished, finalScore: state.score };
        }
        return {
            currentIndex: state.currentIndex + 1,
            selectedAnswer: null,
            typedAnagram: '',
            isAnswered: false,
            timeLeft: 25,
        };
    }),

    selectAnswer: (answer) => set({ selectedAnswer: answer }),

    setTypedAnagram: (updater) => set((state) => ({
        typedAnagram: typeof updater === 'function' ? updater(state.typedAnagram) : updater,
    })),

    setIsAnswered: (value) => set({ isAnswered: value }),

    setTimeLeft: (value) => set((state) => ({
        timeLeft: typeof value === 'function' ? value(state.timeLeft) : value,
    })),

    addScore: () => set((state) => ({ score: state.score + 1 })),
}));
