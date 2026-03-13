import React, { useState } from 'react';
import { ExternalLink, Check, Clock, PlayCircle, GripVertical, Pencil, Trash2 } from 'lucide-react';
import { updateProblemStatus } from '../../services/progressService';
import { toast } from 'react-toastify';

const StatusBadge = ({ status }) => {
  switch (status) {
    case 'completed':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"><Check size={12} /> Done</span>;
    case 'revisit_later':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30"><Clock size={12} /> Revisit</span>;
    default:
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-surfaceHighlight text-textMuted border border-border">Pending</span>;
  }
};

const DifficultyBadge = ({ difficulty }) => {
  switch (difficulty) {
    case 'easy':   return <span className="text-emerald-400 font-medium text-sm">Easy</span>;
    case 'medium': return <span className="text-amber-400 font-medium text-sm">Medium</span>;
    case 'hard':   return <span className="text-rose-400 font-medium text-sm">Hard</span>;
    default:       return null;
  }
};

const ProblemRow = ({ problem, initialStatus, onStatusChange, isAdmin, onEdit, onDelete }) => {
  const [status, setStatus] = useState(initialStatus || 'pending');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusToggle = async () => {
    if (isUpdating) return;
    let newStatus = 'completed';
    if (status === 'completed') newStatus = 'revisit_later';
    if (status === 'revisit_later') newStatus = 'pending';

    const prevStatus = status;
    setStatus(newStatus);
    setIsUpdating(true);
    try {
      await updateProblemStatus(problem._id || problem.id, newStatus);
      if (onStatusChange) onStatusChange(problem._id || problem.id, newStatus);
    } catch (error) {
      toast.error('Failed to update progress');
      setStatus(prevStatus);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className={`grid grid-cols-12 gap-4 py-3 px-4 items-center border-b border-border/50 hover:bg-surfaceHighlight/50 transition-colors group ${status === 'completed' ? 'bg-emerald-900/10' : ''}`}>
      
      {/* Status / Drag Handle Column */}
      <div className="col-span-1 flex items-center justify-center gap-1">
        {isAdmin && (
          <span className="text-textMuted/30 hover:text-textMuted cursor-grab active:cursor-grabbing flex-shrink-0">
            <GripVertical size={14} />
          </span>
        )}
        <button 
          onClick={handleStatusToggle}
          disabled={isUpdating}
          className={`w-6 h-6 rounded flex items-center justify-center transition-all flex-shrink-0 ${
            status === 'completed' ? 'bg-emerald-500 text-white border-emerald-500' :
            status === 'revisit_later' ? 'bg-amber-500 text-white border-amber-500' :
            'bg-surfaceHighlight border-2 border-border hover:border-textMuted text-transparent'
          }`}
        >
          {status === 'completed' && <Check size={16} strokeWidth={3} />}
          {status === 'revisit_later' && <Clock size={16} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Problem Name */}
      <div className={`font-medium flex items-center text-sm md:text-base ${isAdmin ? 'col-span-12 sm:col-span-4' : 'col-span-12 sm:col-span-5'}`}>
        <span className={`${status === 'completed' ? 'text-textMuted line-through' : 'text-white'}`}>
          {problem.title}
        </span>
      </div>

      {/* Links */}
      <div className="col-span-6 sm:col-span-2 flex items-center gap-3">
        {problem.links?.leetcode && (
          <a href={problem.links.leetcode} target="_blank" rel="noreferrer" className="text-textMuted hover:text-primary transition-colors" title="LeetCode">
            <ExternalLink size={18} />
          </a>
        )}
        {problem.links?.youtube && (
          <a href={problem.links.youtube} target="_blank" rel="noreferrer" className="text-textMuted hover:text-rose-500 transition-colors" title="Video Solution">
            <PlayCircle size={18} />
          </a>
        )}
      </div>

      {/* Difficulty */}
      <div className="col-span-3 sm:col-span-2 hidden sm:flex items-center">
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      {/* Status Badge OR Admin Actions */}
      {isAdmin ? (
        <div className="col-span-3 sm:col-span-3 flex items-center justify-end gap-1">
          <StatusBadge status={status} />
          <button
            onClick={() => onEdit && onEdit(problem)}
            className="ml-2 p-1.5 rounded-lg text-textMuted hover:text-primary hover:bg-primary/10 transition-colors opacity-0 group-hover:opacity-100"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete && onDelete(problem)}
            className="p-1.5 rounded-lg text-textMuted hover:text-rose-400 hover:bg-rose-500/10 transition-colors opacity-0 group-hover:opacity-100"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ) : (
        <div className="col-span-6 sm:col-span-2 flex items-center justify-end sm:justify-start">
          <StatusBadge status={status} />
        </div>
      )}

    </div>
  );
};

export default ProblemRow;
