"use client";

import Keyboard from './keyboard/keyboard';
import { Question } from '../types';

interface TypedQuestionProps {
    currentQuestion: Question;
    typedAnswer: string;
    isAnswered: boolean;
    onBackspace: () => void;
    onKeyPress: (key: string) => void;
}

export default function TypedQuestion({ currentQuestion, typedAnswer, isAnswered, onBackspace, onKeyPress }: TypedQuestionProps) {
    return (
        <div className="flex flex-col items-center gap-8 w-full">
            <div
                className="q-option opacity-0 flex flex-wrap justify-center gap-2 cursor-pointer w-full"
                onClick={onBackspace}
                title="Toca para borrar"
            >
                {currentQuestion.correctAnswer.split(' ').map((word, wordIdx, words) => {
                    const globalIndexOffset = words.slice(0, wordIdx).join('').length;
                    const placeholderLetters = currentQuestion.placeholder?.replace(/\s/g, '').toUpperCase() || '';

                    return (
                        <div key={wordIdx} className="flex gap-2 mx-2 mb-2">
                            {word.split('').map((char, charIdx) => {
                                const globalIndex = globalIndexOffset + charIdx;
                                const isFilled = globalIndex < typedAnswer.length;
                                const boxChar = isFilled ? typedAnswer[globalIndex] : '';
                                const placeholderChar = placeholderLetters[globalIndex] || '';

                                let boxStyle = "border-slate-600 bg-slate-800/50 text-slate-300";
                                if (isAnswered) {
                                    const isCorrect = typedAnswer === currentQuestion.correctAnswer.replace(/\s/g, '').toUpperCase();
                                    if (isCorrect) {
                                        boxStyle = "border-emerald-500 bg-emerald-500/20 text-emerald-400 shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]";
                                    } else {
                                        boxStyle = "border-rose-500 bg-rose-500/20 text-rose-400";
                                    }
                                } else if (isFilled) {
                                    boxStyle = "border-cyan-400 bg-cyan-500/10 text-cyan-300 transform scale-105";
                                }

                                return (
                                    <div
                                        key={charIdx}
                                        className={`typed-box w-10 h-12 md:w-12 md:h-14 flex items-center justify-center text-2xl font-bold rounded-lg border-2 transition-all duration-300 ${boxStyle}`}
                                    >
                                        {isAnswered ?
                                            char.toUpperCase() :
                                            (isFilled ? boxChar : <span className="text-slate-500/30">{placeholderChar}</span>)
                                        }
                                    </div>
                                )
                            })}
                        </div>
                    )
                })}
            </div>

            <div className="w-full mt-4 flex justify-center opacity-0 q-timer">
                <Keyboard onKeyPress={onKeyPress} />
            </div>
        </div>
    );
}
