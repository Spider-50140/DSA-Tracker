import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getDifficultyBreakdown } from '../services/analyticsService';
import apiClient from '../services/apiClient';
import { PageLoader } from '../components/common/Loader';
import { User, Mail, GraduationCap, Calendar, Target, Edit2, PlayCircle, BarChart2, BookOpen } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { toast } from 'react-toastify';

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ bio: '', weekly: 0, monthly: 0 });

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const [profileRes, statsRes] = await Promise.all([
          apiClient.get('/users/me'),
          getDifficultyBreakdown()
        ]);
        setProfile(profileRes.data);
        setStats(statsRes.data);
        setEditForm({
          bio: profileRes.data.bio || '',
          weekly: profileRes.data.targets?.weekly || 0,
          monthly: profileRes.data.targets?.monthly || 0
        });
      } catch (error) {
        toast.error('Failed to load profile data');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfileData();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await apiClient.patch('/users/me', {
        bio: editForm.bio,
        targets: {
          weekly: parseInt(editForm.weekly),
          monthly: parseInt(editForm.monthly)
        }
      });
      setProfile({
        ...profile,
        bio: editForm.bio,
        targets: { weekly: parseInt(editForm.weekly), monthly: parseInt(editForm.monthly) }
      });
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  if (isLoading) return <PageLoader />;

  const diffChartData = stats ? [
    { name: 'Easy', value: stats.easy?.completed || 0, color: '#34d399' },
    { name: 'Medium', value: stats.medium?.completed || 0, color: '#fbbf24' },
    { name: 'Hard', value: stats.hard?.completed || 0, color: '#f87171' }
  ].filter(item => item.value > 0) : [];

  const totalSolved = stats ? 
    (stats.easy?.completed || 0) + (stats.medium?.completed || 0) + (stats.hard?.completed || 0) : 0;

  const joinDate = new Date(profile.createdAt).toLocaleDateString('en-US', {
    month: 'long', year: 'numeric'
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      <div className="py-4 border-b border-border/50 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Your Profile</h1>
          <p className="text-textMuted mt-1">Manage your information and view personal metrics.</p>
        </div>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="btn-primary flex items-center gap-2">
            <Edit2 size={16} /> Edit Profile
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <div className="card md:col-span-1 border-primary/20 bg-gradient-to-b from-surface to-surfaceHighlight/30 flex flex-col items-center py-8 text-center">
          <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary/50 flex flex-col items-center justify-center text-primary text-3xl font-bold mb-4 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            {profile.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
          <p className="text-primary font-medium mt-1">{profile.role === 'admin' ? 'Administrator' : 'Student'}</p>
          
          <div className="w-full mt-6 space-y-3 px-6 text-left">
            <div className="flex items-center gap-3 text-textMuted text-sm">
              <Mail size={16} className="text-primary/70" /> {profile.email}
            </div>
            {profile.collegeName && (
              <div className="flex items-center gap-3 text-textMuted text-sm">
                <GraduationCap size={16} className="text-primary/70" /> {profile.collegeName}
              </div>
            )}
            <div className="flex items-center gap-3 text-textMuted text-sm">
              <Calendar size={16} className="text-primary/70" /> Joined {joinDate}
            </div>
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Bio & Targets */}
          <div className="card">
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Edit2 size={20} className="text-primary" /> Edit Information
                </h3>
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-textMuted">Bio</label>
                  <textarea 
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    className="input-field min-h-[100px] resize-y"
                    placeholder="E.g., Preparing for FAANG interviews, focusing on DP..."
                    maxLength={300}
                  />
                  <p className="text-xs text-textMuted text-right">{editForm.bio.length}/300</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-textMuted">Weekly Target (Problems)</label>
                    <input 
                      type="number" 
                      min="0"
                      value={editForm.weekly}
                      onChange={(e) => setEditForm({ ...editForm, weekly: e.target.value })}
                      className="input-field" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-textMuted">Monthly Target (Problems)</label>
                    <input 
                      type="number" 
                      min="0"
                      value={editForm.monthly}
                      onChange={(e) => setEditForm({ ...editForm, monthly: e.target.value })}
                      className="input-field" 
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg text-textMuted hover:text-white transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              // View Mode
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                    About Me
                  </h3>
                  <p className="text-textMuted leading-relaxed">
                    {profile.bio || <span className="italic opacity-50">No bio provided. Edit your profile to add one.</span>}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Target size={20} className="text-secondary" /> Goals
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-surfaceHighlight/30 p-4 rounded-xl border border-border/50">
                      <p className="text-sm text-textMuted font-medium">Weekly Target</p>
                      <p className="text-2xl font-bold text-white mt-1">{profile.targets?.weekly || 0} <span className="text-sm font-normal text-textMuted">problems</span></p>
                    </div>
                    <div className="bg-surfaceHighlight/30 p-4 rounded-xl border border-border/50">
                      <p className="text-sm text-textMuted font-medium">Monthly Target</p>
                      <p className="text-2xl font-bold text-white mt-1">{profile.targets?.monthly || 0} <span className="text-sm font-normal text-textMuted">problems</span></p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="card flex flex-col justify-center items-center py-8">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-3">
                <BookOpen size={24} />
              </div>
              <p className="text-3xl font-bold text-white">{totalSolved}</p>
              <p className="text-sm text-textMuted font-medium mt-1">Total Problems Solved</p>
            </div>

            <div className="card flex flex-col items-center p-6">
              <h3 className="text-sm font-bold text-textMuted w-full text-left mb-2">Difficulty Breakdown</h3>
              {diffChartData.length > 0 ? (
                <div className="w-full h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={diffChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={45}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {diffChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#151C2C', borderColor: '#374151', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-3 mt-1">
                    {diffChartData.map((d, i) => (
                      <div key={i} className="flex items-center gap-1 text-[10px]">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></span>
                        <span className="text-textMuted">{d.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-xs text-textMuted">No data</div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
