
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { rounds, sampleQuestions } from '../data/mockData';
import FullscreenEnforcer from '../components/FullscreenEnforcer';
import { Timer, AlertTriangle, CheckCircle } from 'lucide-react';

const RoundPage = () => {
    const { companyId, roundId } = useParams();
    const navigate = useNavigate();

    const round = rounds[companyId || '']?.find(r => r.id === roundId);
    const questions = sampleQuestions[round?.type || ''] || [];

    const [timeLeft, setTimeLeft] = useState((round?.duration || 10) * 60);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!timeLeft || submitted) return;

        const timer = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) {
                    clearInterval(timer);
                    setSubmitted(true);
                    return 0;
                }
                return t - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, submitted]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    if (!round) return <div>Round not found</div>;

    if (submitted) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
                <div className="text-center max-w-lg w-full bg-slate-800 p-10 rounded-2xl shadow-2xl border border-green-500/20">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 mb-6">
                        <CheckCircle className="h-10 w-10 text-green-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">Round Completed!</h2>
                    <p className="text-slate-400 mb-8">Your responses have been recorded.</p>
                    <button
                        onClick={() => {
                            document.exitFullscreen().catch(err => console.log(err));
                            navigate('/dashboard');
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-lg font-bold transition-all"
                    >
                        Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col">
            <FullscreenEnforcer />

            {/* Header */}
            <header className="bg-slate-800 border-b border-slate-700 py-4 px-8 flex justify-between items-center sticky top-0 z-10 shadow-lg">
                <div>
                    <h1 className="text-xl font-bold text-white">{round.name}</h1>
                    <p className="text-sm text-slate-400">Company ID: {companyId?.toUpperCase()}</p>
                </div>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${timeLeft < 300 ? 'bg-red-500/10 text-red-400 animate-pulse' : 'bg-indigo-500/10 text-indigo-400'}`}>
                    <Timer className="h-5 w-5" />
                    <span className="text-xl font-mono font-bold">{formatTime(timeLeft)}</span>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 p-8 max-w-4xl mx-auto w-full">
                {questions.length > 0 ? (
                    <div className="space-y-8">
                        {questions.map((q, idx) => (
                            <div key={q.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
                                <div className="flex space-x-4">
                                    <span className="text-slate-500 font-mono text-lg">0{idx + 1}</span>
                                    <div className="flex-1">
                                        <p className="text-lg text-white mb-4">{q.text}</p>
                                        {q.options ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {q.options.map((opt, optIdx) => (
                                                    <label key={optIdx} className="flex items-center space-x-3 p-3 rounded-lg border border-slate-600 cursor-pointer hover:bg-slate-700/50 hover:border-indigo-500 transition-all group">
                                                        <input type="radio" name={`q-${q.id}`} className="accent-indigo-500 w-4 h-4" />
                                                        <span className="text-slate-300 group-hover:text-white">{opt}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        ) : (
                                            <textarea
                                                className="w-full h-40 bg-slate-900 border border-slate-600 rounded-lg p-4 text-white font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                                                placeholder="Write your answer here..."
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500">
                        <AlertTriangle className="h-12 w-12 mb-4 opacity-50" />
                        <p>No sample questions available for this round.</p>
                    </div>
                )}

                <div className="mt-12 flex justify-end">
                    <button
                        onClick={() => setSubmitted(true)}
                        className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
                    >
                        Submit Test
                    </button>
                </div>
            </main>
        </div>
    );
};

export default RoundPage;
