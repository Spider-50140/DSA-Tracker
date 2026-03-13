import React, { useState, useRef } from 'react';
import { ChevronDown, ChevronUp, Loader2, GripVertical, X, Pencil, Trash2 } from 'lucide-react';
import ProblemRow from './ProblemRow';
import { getTopicProblems } from '../../services/topicService';
import { reorderProblems, updateProblem, deleteProblem } from '../../services/adminService';
import { toast } from 'react-toastify';

// ─── Edit Problem Modal ────────────────────────────────────────────────────────
const EditProblemModal = ({ problem, onClose, onSaved }) => {
  const [form, setForm] = useState({
    title: problem.title || '',
    difficulty: problem.difficulty || 'easy',
    leetcode: problem.links?.leetcode || '',
    youtube: problem.links?.youtube || '',
    article: problem.links?.article || '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    setIsSaving(true);
    try {
      await updateProblem(problem._id, {
        title: form.title.trim(),
        difficulty: form.difficulty,
        links: {
          leetcode: form.leetcode || undefined,
          youtube: form.youtube || undefined,
          article: form.article || undefined,
        },
      });
      toast.success('Question updated!');
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err.message || 'Failed to update question');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><Pencil size={18} className="text-primary" /> Edit Question</h2>
            <p className="text-textMuted text-sm mt-0.5">Update the question details below</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-surfaceHighlight text-textMuted hover:text-white transition-colors"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1.5">Problem Title *</label>
            <input name="title" value={form.title} onChange={handleChange} className="input-field w-full" />
          </div>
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
          <div className="space-y-3">
            <label className="block text-sm font-medium text-textMuted">Links (optional)</label>
            <input name="leetcode" value={form.leetcode} onChange={handleChange} placeholder="LeetCode URL" className="input-field w-full" />
            <input name="youtube" value={form.youtube} onChange={handleChange} placeholder="YouTube URL" className="input-field w-full" />
            <input name="article" value={form.article} onChange={handleChange} placeholder="Article URL" className="input-field w-full" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-textMuted hover:bg-surfaceHighlight transition-colors font-medium">Cancel</button>
            <button type="submit" disabled={isSaving} className="flex-1 btn-primary flex items-center justify-center gap-2">
              {isSaving ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : <><Pencil size={16} /> Save Changes</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Delete Confirm Modal ──────────────────────────────────────────────────────
const DeleteConfirmModal = ({ problem, onClose, onDeleted, onTopicDeleted }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const { data } = await deleteProblem(problem._id);
      toast.success(`"${problem.title}" deleted`);
      if (data?.topicDeleted) {
        onTopicDeleted && onTopicDeleted();
      } else {
        onDeleted(problem._id);
      }
      onClose();
    } catch (err) {
      toast.error(err.message || 'Failed to delete question');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface border border-rose-500/30 rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center mb-4">
            <Trash2 size={22} className="text-rose-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Delete Question?</h2>
          <p className="text-textMuted text-sm">
            Are you sure you want to delete <span className="text-white font-medium">"{problem.title}"</span>? This action cannot be undone.
          </p>
          <div className="flex gap-3 mt-6">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-textMuted hover:bg-surfaceHighlight transition-colors font-medium">Cancel</button>
            <button onClick={handleDelete} disabled={isDeleting} className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold transition-colors flex items-center justify-center gap-2">
              {isDeleting ? <><Loader2 size={16} className="animate-spin" /> Deleting...</> : <><Trash2 size={16} /> Delete</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Topic Accordion ───────────────────────────────────────────────────────────
const TopicAccordion = ({ topic, progressMap, onProgressUpdate, isAdmin, onTopicDeleted }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [problems, setProblems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [isReordering, setIsReordering] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [deletingProblem, setDeletingProblem] = useState(null);
  const dragItem = useRef(null);
  const dragOver = useRef(null);

  const topicId = topic._id || topic.id;

  const completedCount = problems.reduce((acc, prob) => {
    const stat = progressMap[prob._id || prob.id];
    return acc + (stat === 'completed' ? 1 : 0);
  }, 0);

  const isCompleted = completedCount > 0 && completedCount === problems.length && hasFetched;
  const percentage = topic.totalProblems > 0
    ? Math.round(((hasFetched ? completedCount : 0) / topic.totalProblems) * 100)
    : 0;

  const handleToggle = async () => {
    setIsOpen(prev => !prev);
    if (!isOpen && !hasFetched) {
      setIsLoading(true);
      try {
        const { data } = await getTopicProblems(topicId);
        setProblems(data);
        setHasFetched(true);
      } catch (error) {
        toast.error(`Failed to load problems for ${topic.name}`);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Called by parent when a new problem was added to this topic
  const refreshProblems = async () => {
    try {
      const { data } = await getTopicProblems(topicId);
      setProblems(data);
    } catch (e) { /* silent */ }
  };

  // ── Drag handlers ─────────────────────────────────────────────────────────
  const handleDragStart = (index) => { dragItem.current = index; };

  const handleDragEnter = (index) => {
    dragOver.current = index;
    if (dragItem.current === null || dragItem.current === index) return;
    const reordered = [...problems];
    const dragged = reordered.splice(dragItem.current, 1)[0];
    reordered.splice(index, 0, dragged);
    dragItem.current = index;
    setProblems(reordered);
  };

  const handleDragEnd = async () => {
    dragItem.current = null;
    dragOver.current = null;
    if (isReordering) return;
    setIsReordering(true);
    try {
      const orderedIds = problems.map(p => p._id || p.id);
      await reorderProblems({ topicId, orderedIds });
      toast.success('Order saved!');
    } catch (e) {
      toast.error('Failed to save order');
    } finally {
      setIsReordering(false);
    }
  };

  // ── Edit / Delete handlers ─────────────────────────────────────────────────
  const handleProblemSaved = async () => {
    // Refresh problem list to show updated data
    try {
      const { data } = await getTopicProblems(topicId);
      setProblems(data);
    } catch (e) { /* silent */ }
  };

  const handleProblemDeleted = (deletedId) => {
    setProblems(prev => prev.filter(p => (p._id || p.id) !== deletedId));
  };

  return (
    <>
      <div className={`card overflow-hidden transition-all duration-300 p-0 mb-4 ${isCompleted ? 'border-primary/50 bg-primary/5' : ''}`} id={`topic-${topicId}`}>
        {/* Accordion Header */}
        <div onClick={handleToggle} className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-surfaceHighlight/30 transition-colors">
          <div className="flex-1 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
            <h3 className="text-xl font-bold">{topic.name}</h3>
            <div className="flex items-center gap-4 text-sm font-medium text-textMuted">
              <span className="bg-surfaceHighlight px-3 py-1 rounded-full text-white">{topic.totalProblems} Problems</span>
              {hasFetched && (
                <span className={isCompleted ? 'text-primary' : ''}>{completedCount} / {topic.totalProblems} Solved</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block w-24 h-2 bg-surfaceHighlight rounded-full overflow-hidden">
              <div className={`h-full transition-all duration-500 ${isCompleted ? 'bg-primary' : 'bg-secondary'}`} style={{ width: `${percentage}%` }} />
            </div>
            <div className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-primary/20 text-primary' : 'bg-surfaceHighlight text-white'}`}>
              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
          </div>
        </div>

        {/* Accordion Content */}
        {isOpen && (
          <div className="border-t border-border bg-background/50">
            {/* Table Header */}
            <div className="hidden sm:grid grid-cols-12 gap-4 py-3 px-4 text-xs font-semibold text-textMuted tracking-wider uppercase bg-surfaceHighlight/50">
              <div className="col-span-1 text-center">Status</div>
              <div className={isAdmin ? 'col-span-4' : 'col-span-5'}>Problem</div>
              <div className="col-span-2">Links</div>
              <div className="col-span-2">Difficulty</div>
              <div className={isAdmin ? 'col-span-3' : 'col-span-2'}>Progress</div>
            </div>

            <div className="divide-y divide-border/50">
              {isLoading ? (
                <div className="py-8 flex justify-center text-primary"><Loader2 className="animate-spin" size={24} /></div>
              ) : problems.length > 0 ? (
                problems.map((problem, index) => (
                  <div
                    key={problem._id || problem.id}
                    draggable={isAdmin}
                    onDragStart={() => isAdmin && handleDragStart(index)}
                    onDragEnter={() => isAdmin && handleDragEnter(index)}
                    onDragEnd={() => isAdmin && handleDragEnd()}
                    onDragOver={(e) => e.preventDefault()}
                  >
                    <ProblemRow
                      problem={problem}
                      initialStatus={progressMap[problem._id || problem.id] || 'pending'}
                      onStatusChange={onProgressUpdate}
                      isAdmin={isAdmin}
                      onEdit={setEditingProblem}
                      onDelete={setDeletingProblem}
                    />
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-textMuted">No problems found in this topic.</div>
              )}
            </div>

            {isAdmin && (
              <div className="px-4 py-2 text-xs text-textMuted bg-surfaceHighlight/20 border-t border-border/30 flex items-center gap-1">
                <GripVertical size={12} /> Drag rows to reorder · Hover a row to edit or delete
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modals rendered outside the accordion to avoid z-index issues */}
      {editingProblem && (
        <EditProblemModal
          problem={editingProblem}
          onClose={() => setEditingProblem(null)}
          onSaved={handleProblemSaved}
        />
      )}
      {deletingProblem && (
        <DeleteConfirmModal
          problem={deletingProblem}
          onClose={() => setDeletingProblem(null)}
          onDeleted={handleProblemDeleted}
          onTopicDeleted={onTopicDeleted}
        />
      )}
    </>
  );
};

export default TopicAccordion;
