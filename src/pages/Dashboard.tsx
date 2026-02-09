
import { companies } from '../data/mockData';
import CompanyCard from '../components/CompanyCard';
import { LayoutDashboard } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-slate-900 p-8">
            <div className="mx-auto max-w-7xl">
                <header className="mb-12">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-indigo-600/20 rounded-xl">
                            <LayoutDashboard className="h-8 w-8 text-indigo-400" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
                            <p className="mt-2 text-slate-400">Select a company drive to begin your assessment</p>
                        </div>
                    </div>
                </header>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {companies.map((company) => (
                        <CompanyCard key={company.id} company={company} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
