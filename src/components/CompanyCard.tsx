
import type { Company } from '../data/mockData';
import { Building2, Calendar, Briefcase, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CompanyCardProps {
    company: Company;
}

const CompanyCard = ({ company }: CompanyCardProps) => {
    const navigate = useNavigate();

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-slate-800 p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 border border-slate-700 hover:border-indigo-500/50">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-indigo-500/10 blur-xl transition-all group-hover:bg-indigo-500/20" />

            <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-lg bg-slate-700/50 p-3 ring-1 ring-white/10">
                        <Building2 className="h-8 w-8 text-indigo-400" />
                    </div>
                    <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400 ring-1 ring-indigo-500/20">
                        Active Drive
                    </span>
                </div>

                <h3 className="mb-2 text-xl font-bold text-white">{company.name}</h3>

                <div className="mb-6 space-y-2">
                    <div className="flex items-center text-sm text-slate-400">
                        <Briefcase className="mr-2 h-4 w-4 text-slate-500" />
                        {company.role}
                    </div>
                    <div className="flex items-center text-sm text-slate-400">
                        <Calendar className="mr-2 h-4 w-4 text-slate-500" />
                        {company.date}
                    </div>
                </div>

                <button
                    onClick={() => navigate(`/drive/${company.id}`)}
                    className="flex w-full items-center justify-center rounded-lg bg-white/5 py-2.5 text-sm font-medium text-white ring-1 ring-white/10 transition-all hover:bg-indigo-600 hover:ring-indigo-600 group-hover:shadow-lg"
                >
                    View Drive
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
            </div>
        </div>
    );
};

export default CompanyCard;
