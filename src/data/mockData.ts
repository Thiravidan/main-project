
export interface Company {
    id: string;
    name: string;
    role: string;
    date: string;
    description: string;
}

export interface Round {
    id: string;
    name: string;
    type: 'aptitude' | 'technical' | 'coding' | 'hr';
    duration: number; // in minutes
}

export interface Question {
    id: number;
    text: string;
    options?: string[];
    correctAnswer?: string;
}

export const companies: Company[] = [
    {
        id: 'tcs',
        name: 'TCS Placement Drive',
        role: 'System Engineer',
        date: '10th Feb 2026',
        description: 'Recruitment for Ninja and Digital profiles.'
    },
    {
        id: 'infosys',
        name: 'Infosys Placement Drive',
        role: 'Specialist Programmer',
        date: '12th Feb 2026',
        description: 'Hiring for Power Programmer and SP roles.'
    }
];

export const rounds: Record<string, Round[]> = {
    'tcs': [
        { id: 'r1', name: 'Aptitude Round', type: 'aptitude', duration: 10 },
        { id: 'r2', name: 'Technical MCQ', type: 'technical', duration: 15 },
        { id: 'r3', name: 'Coding Round', type: 'coding', duration: 30 },
        { id: 'r4', name: 'HR Interview', type: 'hr', duration: 10 }
    ],
    'infosys': [
        { id: 'r1', name: 'Online Test', type: 'aptitude', duration: 60 },
        { id: 'r2', name: 'Technical Interview', type: 'technical', duration: 45 },
        { id: 'r3', name: 'HR Interview', type: 'hr', duration: 20 }
    ]
};

export const sampleQuestions: Record<string, Question[]> = {
    'aptitude': [
        { id: 1, text: 'What is the next number in the series: 2, 4, 8, 16...?', options: ['30', '32', '24', '18'], correctAnswer: '32' },
        { id: 2, text: 'If A is 50% of B, then B is what % of A?', options: ['50%', '100%', '200%', '150%'], correctAnswer: '200%' }
    ],
    'technical': [
        { id: 1, text: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Tree'], correctAnswer: 'Stack' },
        { id: 2, text: 'Time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'], correctAnswer: 'O(log n)' }
    ]
};
