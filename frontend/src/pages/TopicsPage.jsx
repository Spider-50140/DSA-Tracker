import React, { useState, useEffect } from 'react';
import TopicAccordion from '../components/topics/TopicAccordion';
import { getTopics } from '../services/topicService';
import { getUserProgress } from '../services/progressService';
import { createProblem } from '../services/adminService';
import { PageLoader } from '../components/common/Loader';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { Search, Plus, X, Loader2 } from 'lucide-react';

// ─── Add Question Modal ────────────────────────────────────────────────────────
const AddQuestionModal = ({ topics, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    topicId: topics[0]?._id || '',
    title: '',
    difficulty: 'easy',
    leetcode: '',
    youtube: '',
    article: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.topicId) { toast.error('Please select a topic'); return; }

    setIsSubmitting(true);
    try {
      const slug = form.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.random().toString(36).substring(7);
      const selectedTopic = topics.find(t => t._id === form.topicId);
      const order = (selectedTopic?.totalProblems || 0) + 1;

      await createProblem({
        topicId: form.topicId,
        title: form.title.trim(),
        slug,
        difficulty: form.difficulty,
        order,
        links: {
          leetcode: form.leetcode || undefined,
          youtube: form.youtube || undefined,
          article: form.article || undefined,
        },
      });
      toast.success(`"${form.title}" added successfully!`);
      onSuccess(form.topicId);
      onClose();
    } catch (err) {
      toast.error(err.message || 'Failed to add question');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-white">Add New Question</h2>
            <p className="text-textMuted text-sm mt-0.5">Fill in the details below</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-surfaceHighlight text-textMuted hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Topic */}
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1.5">Topic *</label>
            <select name="topicId" value={form.topicId} onChange={handleChange}
              className="input-field w-full bg-background">
              {topics.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
            </select>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1.5">Problem Title *</label>
            <input name="title" value={form.title} onChange={handleChange}
              placeholder="e.g. Two Sum" className="input-field w-full" />
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1.5">Difficulty *</label>
            <div className="flex gap-3">
              {['easy', 'medium', 'hard'].map(d => (
                <button key={d} type="button" onClick={() => setForm(p => ({ ...p, difficulty: d }))}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold capitalize border transition-all ${
                    form.difficulty === d
                      ? d === 'easy' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                        : d === 'medium' ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                        : 'bg-rose-500/20 border-rose-500/50 text-rose-400'
                      : 'bg-surfaceHighlight border-border text-textMuted hover:border-textMuted'
                  }`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-textMuted">Links (optional)</label>
            <input name="leetcode" value={form.leetcode} onChange={handleChange}
              placeholder="LeetCode URL" className="input-field w-full" />
            <input name="youtube" value={form.youtube} onChange={handleChange}
              placeholder="YouTube URL" className="input-field w-full" />
            <input name="article" value={form.article} onChange={handleChange}
              placeholder="Article URL" className="input-field w-full" />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-border text-textMuted hover:bg-surfaceHighlight transition-colors font-medium">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting}
              className="flex-1 btn-primary flex items-center justify-center gap-2">
              {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Adding...</> : <><Plus size={16} /> Add Question</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Topics Page ───────────────────────────────────────────────────────────────
const TopicsPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [topics, setTopics] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [topicsRes, progressRes] = await Promise.all([
          getTopics(),
          getUserProgress()
        ]);
        setTopics(topicsRes.data);
        const map = {};
        progressRes.data.forEach(item => { map[item.problemId] = item.status; });
        setProgressMap(map);
      } catch (error) {
        toast.error("Failed to load topics. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleProgressUpdate = (problemId, status) => {
    setProgressMap(prev => ({ ...prev, [problemId]: status }));
  };

  // After adding a new question, bump totalProblems count on that topic locally
  const handleQuestionAdded = (topicId) => {
    setTopics(prev => prev.map(t =>
      (t._id === topicId) ? { ...t, totalProblems: (t.totalProblems || 0) + 1 } : t
    ));
  };

  const handleTopicDeleted = (topicId) => {
    setTopics(prev => prev.filter(t => t._id !== topicId));
  };

  if (isLoading) return <PageLoader />;

  const filteredTopics = topics.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">

      {/* Header and Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-border/50">
        <div>
          <h1 className="text-3xl font-bold text-white">DSA Topics</h1>
          <p className="text-textMuted mt-1">Master data structures and algorithms step by step</p>
        </div>
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-textMuted">
            <Search size={18} />
          </div>
          <input
            type="text"
            className="input-field pl-10 bg-surface/80"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Topics List */}
      <div className="mt-6">
        {filteredTopics.length > 0 ? (
          filteredTopics.map(topic => (
            <TopicAccordion
              key={topic._id || topic.id}
              topic={topic}
              progressMap={progressMap}
              onProgressUpdate={handleProgressUpdate}
              isAdmin={isAdmin}
              onTopicDeleted={() => handleTopicDeleted(topic._id)}
            />
          ))
        ) : (
          <div className="text-center py-20 card bg-surfaceHighlight/10 border-dashed">
            <p className="text-xl font-medium text-textMuted">No topics found matching "{searchQuery}"</p>
            <button onClick={() => setSearchQuery('')} className="mt-4 text-primary hover:underline">
              Clear search
            </button>
          </div>
        )}
      </div>

      {/* Admin: Floating Add Question Button */}
      {isAdmin && (
        <button
          onClick={() => setShowAddModal(true)}
          className="fixed bottom-8 right-8 z-40 flex items-center gap-2 bg-primary hover:bg-primaryHover text-white font-semibold px-5 py-3.5 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105 active:scale-95"
          title="Add new question"
        >
          <Plus size={20} />
          Add Question
        </button>
      )}

      {/* Add Question Modal */}
      {showAddModal && (
        <AddQuestionModal
          topics={topics}
          onClose={() => setShowAddModal(false)}
          onSuccess={handleQuestionAdded}
        />
      )}
    </div>
  );
};

export default TopicsPage;
