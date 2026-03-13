import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid
} from 'recharts';
import { 
  getSummary, getDifficultyBreakdown, 
  getTopicProgress, getWeeklyTrend, getRevisionList 
} from '../services/analyticsService';
import { PageLoader } from '../components/common/Loader';
import { ExternalLink, BookOpen, AlertCircle, BarChart2 } from 'lucide-react';
import { toast } from 'react-toastify';

const ProgressPage = () => {
  const [data, setData] = useState({
    summary: null,
    difficulty: null,
    topicProgress: null,
    weeklyTrend: null,
    revisions: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [sumRes, diffRes, topicRes, weekRes, revRes] = await Promise.all([
          getSummary(),
          getDifficultyBreakdown(),
          getTopicProgress(),
          getWeeklyTrend(),
          getRevisionList()
        ]);
        
        setData({
          summary: sumRes.data,
          difficulty: diffRes.data,
          topicProgress: topicRes.data,
          weeklyTrend: weekRes.data,
          revisions: revRes.data
        });
      } catch (error) {
        toast.error("Failed to load analytics data");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAnalytics();
  }, []);

  if (isLoading) return <PageLoader />;
  if (!data.summary) return null;

  // Format data for Recharts
  const diffChartData = [
    { name: 'Easy', value: data.difficulty?.easy?.completed || 0, color: '#34d399' },
    { name: 'Medium', value: data.difficulty?.medium?.completed || 0, color: '#fbbf24' },
    { name: 'Hard', value: data.difficulty?.hard?.completed || 0, color: '#f87171' }
  ].filter(item => item.value > 0);

  const topicChartData = data.topicProgress?.map(t => ({
    name: t.topic,
    completed: t.completed,
    pending: t.total - t.completed
  })).filter(t => t.completed > 0 || t.pending > 0) || [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surfaceHighlight border border-border p-3 rounded-lg shadow-lg text-sm">
          <p className="font-semibold text-white mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: entry.color }} />
              <span className="text-textMuted">{entry.name}:</span>
              <span className="text-white font-medium">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      <div className="py-4 border-b border-border/50">
        <h1 className="text-3xl font-bold text-white">Your Analytics</h1>
        <p className="text-textMuted mt-1">Visualize your problem-solving progress and identify areas for improvement.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Difficulty Distribution Chart */}
        <div className="card flex flex-col items-center">
          <h2 className="text-lg font-bold w-full text-left mb-4">Difficulty Distribution</h2>
          {diffChartData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diffChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {diffChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                {diffChartData.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: d.color }}></span>
                    <span className="text-white">{d.name}: {d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-textMuted">
              <AlertCircle size={32} className="mb-2 opacity-50" />
              <p>No problems solved yet.</p>
            </div>
          )}
        </div>

        {/* Weekly Trend Chart */}
        <div className="card">
          <h2 className="text-lg font-bold mb-4">Last 7 Days Activity</h2>
          {data.weeklyTrend?.length > 0 && data.weeklyTrend.some(t => t.count > 0) ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.weeklyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                  <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    name="Solved" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 4, strokeWidth: 2, stroke: '#151c2c' }}
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-textMuted">
              <BarChart2 size={32} className="mb-2 opacity-50" />
              <p>No activity in the last 7 days.</p>
            </div>
          )}
        </div>

        {/* Topic Progress Bar Chart - Full Width */}
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-bold mb-4">Topic Completion Overview</h2>
          <div className="h-80 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topicChartData}
                margin={{ top: 20, right: 0, left: -20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#9ca3af" 
                  tick={{ fontSize: 11 }}
                  angle={-45}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#1f2937' }} />
                <Bar dataKey="completed" name="Solved" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
                <Bar dataKey="pending" name="Remaining" stackId="a" fill="#374151" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revision List - Full Width */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="text-amber-500" size={20} />
              Needs Revision
            </h2>
            <span className="bg-surfaceHighlight text-textMuted px-3 py-1 rounded-full text-sm">
              {data.revisions?.length || 0} items
            </span>
          </div>

          {data.revisions?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/50 text-textMuted text-sm font-medium">
                    <th className="pb-3 px-4 font-normal">Problem Name</th>
                    <th className="pb-3 px-4 font-normal">Topic</th>
                    <th className="pb-3 px-4 font-normal text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {data.revisions.map((rev) => (
                    <tr key={rev.problemId} className="hover:bg-surfaceHighlight/30 transition-colors group">
                      <td className="py-3 px-4 text-white font-medium group-hover:text-primary transition-colors">
                        {rev.title}
                      </td>
                      <td className="py-3 px-4 text-textMuted text-sm">
                        <span className="bg-surfaceHighlight px-2.5 py-1 rounded-md">
                          {rev.topic}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <a 
                          href={`/topics`} 
                          className="inline-flex items-center gap-1 text-xs text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Find in Topics <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-textMuted bg-surfaceHighlight/10 rounded-lg border border-dashed border-border">
              <AlertCircle size={40} className="mb-3 opacity-50" />
              <p>Your revision list is empty.</p>
              <p className="text-sm mt-1">Mark difficult problems as "Revisit Later" and they'll appear here.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProgressPage;
