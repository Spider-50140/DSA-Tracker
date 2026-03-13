import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, BarChart2, TrendingUp, Compass, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getSummary } from '../services/analyticsService';
import { PageLoader } from '../components/common/Loader';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await getSummary();
        setSummary(data);
      } catch (error) {
        console.error("Failed to fetch dashboard summary", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (isLoading) return <PageLoader />;

  const isNewStudent = summary?.completed === 0;

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-textMuted bg-clip-text text-transparent">
            Welcome back, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-textMuted mt-1">
            {isNewStudent 
              ? "Ready to start your DSA preparation journey?" 
              : `You've solved ${summary?.completed} problems so far. Keep it up!`}
          </p>
        </div>
        <button 
          onClick={() => navigate('/topics')} 
          className="btn-primary flex items-center gap-2 self-start md:self-auto"
        >
          <Compass size={18} />
          {isNewStudent ? "Start First Topic" : "Continue Prep"}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-textMuted text-sm font-medium mb-1">Total Completed</p>
            <p className="text-3xl font-bold text-white">{summary?.completed || 0}</p>
          </div>
          <div className="w-12 h-12 bg-secondary/20 flex items-center justify-center rounded-xl text-secondary">
            <BookOpen size={24} />
          </div>
        </div>
        
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-textMuted text-sm font-medium mb-1">To Revisit</p>
            <p className="text-3xl font-bold text-white">{summary?.revisitLater || 0}</p>
          </div>
          <div className="w-12 h-12 bg-primary/20 flex items-center justify-center rounded-xl text-primary">
             <TrendingUp size={24} />
          </div>
        </div>
        
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-textMuted text-sm font-medium mb-1">Pending Problems</p>
            <p className="text-3xl font-bold text-white">{summary?.pending || 0}</p>
          </div>
          <div className="w-12 h-12 bg-surfaceHighlight flex items-center justify-center rounded-xl text-textMuted">
             <BarChart2 size={24} />
          </div>
        </div>

        <div className="card flex items-center justify-between relative overflow-hidden group hover:border-primary/50 transition-colors">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary to-secondary" style={{ width: `${summary?.completionPercentage || 0}%` }}></div>
          <div>
             <p className="text-textMuted text-sm font-medium mb-1">Overall Progress</p>
             <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-white">{summary?.completionPercentage || 0}%</p>
             </div>
          </div>
        </div>
      </div>

      {/* Main calls to action mapping */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div 
          onClick={() => navigate('/topics')}
          className="card cursor-pointer group hover:border-primary/50 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 bg-primary/20 flex items-center justify-center rounded-lg text-primary mb-4">
              <BookOpen size={20} />
            </div>
            <h2 className="text-xl font-bold mb-2">Topic Sheets</h2>
            <p className="text-textMuted">Dive into organized DSA problems categorized by topic, structure, and difficulty. Track your understanding efficiently.</p>
          </div>
          <div className="flex items-center text-primary mt-6 font-medium group-hover:translate-x-1 transition-transform w-max">
            Browse Topics <ArrowRight size={16} className="ml-2" />
          </div>
        </div>

        <div 
          onClick={() => navigate('/progress')}
          className="card cursor-pointer group hover:border-secondary/50 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 bg-secondary/20 flex items-center justify-center rounded-lg text-secondary mb-4">
              <BarChart2 size={20} />
            </div>
            <h2 className="text-xl font-bold mb-2">Detailed Analytics</h2>
            <p className="text-textMuted">Analyze your difficulty breakdown, topic strengths, weekly problem solving velocity, and manage your revision lists.</p>
          </div>
          <div className="flex items-center text-secondary mt-6 font-medium group-hover:translate-x-1 transition-transform w-max">
            View Analytics <ArrowRight size={16} className="ml-2" />
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default DashboardPage;
