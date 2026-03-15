export type Question = {
    id: number;
    category: string;
    question: string;
    options: string[];
    correctAnswer: string;
    difficulty: string;
    type?: 'choice' | 'typed';
    placeholder?: string;
};

