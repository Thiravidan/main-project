
import { useParams, useNavigate } from 'react-router-dom';
import { companies, rounds } from '../data/mockData';
import { Clock, CheckCircle2, ArrowLeft, PlayCircle } from 'lucide-react';

const DriveDetails = () => {
    const { companyId } = useParams();
    const navigate = useNavigate();

    const company = companies.find(c => c.id === companyId);
    const companyRounds = rounds[companyId || ''] || [];

    if (!company) return <div>Company not found</div>;

    return (
        <div className="min-h-screen bg-slate-900 p-8">
            <div className="mx-auto max-w-5xl">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="mb-8 flex items-center text-slate-400 hover:text-white transition-colors"
                >
                    <ArrowLeft className="mr-2 h-5 w-5" /> Back to Dashboard
                </button>

                <div className="rounded-2xl bg-slate-800 p-8 shadow-xl border border-slate-700 mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">{company.name}</h1>
                    <p className="text-xl text-indigo-400 mb-4">{company.role}</p>
                    <p className="text-slate-400">{company.description}</p>
                </div>

                <h2 className="text-2xl font-bold text-white mb-6 pl-2 border-l-4 border-indigo-500">Selection Process</h2>

                <div className="space-y-4">
                    {companyRounds.map((round, index) => (
                        <div key={round.id} className="relative overflow-hidden rounded-xl bg-slate-800 p-6 shadow-md transition-all hover:bg-slate-800/80 border border-slate-700/50 hover:border-indigo-500/30">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="text-6xl font-bold text-slate-500">{(index + 1).toString().padStart(2, '0')}</span>
                            </div>

                            <div className="relative flex items-center justify-between">
                                <div className="flex items-center space-x-6">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/20">
                                        {round.type === 'aptitude' && <CheckCircle2 className="h-6 w-6" />}
                                        {round.type === 'technical' && <Clock className="h-6 w-6" />}
                                        {round.type === 'coding' && <PlayCircle className="h-6 w-6" />}
                                        {round.type === 'hr' && <CheckCircle2 className="h-6 w-6" />}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{round.name}</h3>
                                        <div className="flex items-center text-sm text-slate-400 mt-1">
                                            <Clock className="mr-2 h-4 w-4" />
                                            {round.duration} mins
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => navigate(`/round/${companyId}/${round.id}`)}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95 flex items-center"
                                >
                                    Attend Round <PlayCircle className="ml-2 h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DriveDetails;
