"use client";

import { CheckCircle2, XCircle } from 'lucide-react';
import { Question } from '../types';

interface ChoiceQuestionProps {
    currentQuestion: Question;
    selectedAnswer: string | null;
    isAnswered: boolean;
    onAnswer: (option: string) => void;
}

export default function ChoiceQuestion({ currentQuestion, selectedAnswer, isAnswered, onAnswer }: ChoiceQuestionProps) {
    return (
        <div className="flex flex-col gap-3 w-full">
            {currentQuestion.options.map((option, idx) => {
                const isCorrect = option === currentQuestion.correctAnswer;
                const isSelected = option === selectedAnswer;

                let btnStyle = "bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-500";

                if (isAnswered) {
                    if (isCorrect) {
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
                        onClick={() => onAnswer(option)}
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
    );
}
