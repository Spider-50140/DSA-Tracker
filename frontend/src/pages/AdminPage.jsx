import React, { useState } from 'react';
import { Shield, Upload, Database, AlertTriangle, FileJson, Check } from 'lucide-react';
import { importJson } from '../services/adminService';
import { toast } from 'react-toastify';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
const API_DOCS_URL = API_BASE_URL.replace(/\/api\/v1\/?$/, '/api-docs');

const AdminPage = () => {
  const [jsonText, setJsonText] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [importResults, setImportResults] = useState(null);

  const handleJsonImport = async (e) => {
    e.preventDefault();
    if (!jsonText.trim()) {
      toast.error('Please enter JSON data');
      return;
    }

    let parsedData;
    try {
      parsedData = JSON.parse(jsonText);
    } catch (err) {
      toast.error('Invalid JSON format');
      return;
    }

    setIsImporting(true);
    setImportResults(null);
    try {
      const { data } = await importJson(parsedData);
      setImportResults(data);
      toast.success(data.message || 'Import successful');
      setJsonText(''); // Clear on success
    } catch (error) {
      toast.error(error.message || 'Failed to import data');
    } finally {
      setIsImporting(false);
    }
  };

  const loadExampleTemplate = () => {
    setJsonText(JSON.stringify({
      topics: [
        {
          name: "Example Topic",
          problems: [
            {
              title: "Example Problem 1",
              difficulty: "easy",
              leetcode: "https://leetcode.com/...",
              youtube: "https://youtube.com/..."
            }
          ]
        }
      ]
    }, null, 2));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      <div className="py-4 border-b border-border/50 flex items-center gap-3">
        <div className="p-3 bg-red-500/20 text-red-500 rounded-lg">
          <Shield size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-textMuted mt-1">Manage platform content and bulk operations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Import Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card border-primary/20">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Database className="text-primary" size={20} /> Bulk Content Import
            </h2>
            <p className="text-textMuted text-sm mb-4">
              Upload topics and their corresponding problems in bulk using JSON format. This will synchronize the static curriculum content.
            </p>

            <form onSubmit={handleJsonImport} className="space-y-4">
              <div className="relative">
                <div className="absolute top-3 right-3 flex gap-2">
                  <button 
                    type="button" 
                    onClick={loadExampleTemplate}
                    className="text-xs flex items-center gap-1 bg-surface py-1 px-2 rounded hover:bg-surfaceHighlight transition-colors text-textMuted hover:text-white border border-border"
                  >
                    <FileJson size={14} /> Load Template
                  </button>
                </div>
                <textarea
                  value={jsonText}
                  onChange={(e) => setJsonText(e.target.value)}
                  className="input-field font-mono text-sm min-h-[300px] resize-y"
                  placeholder='{"topics": [{"name": "Trees", "problems": [...]}]}'
                />
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  type="submit" 
                  disabled={isImporting || !jsonText.trim()} 
                  className="btn-primary flex items-center gap-2"
                >
                  {isImporting ? (
                    <><span className="animate-spin text-white">⭮</span> Importing...</>
                  ) : (
                    <><Upload size={18} /> Execute Import</>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Import Results Area */}
          {importResults && (
            <div className="card bg-emerald-900/10 border-emerald-500/30 animate-in zoom-in-95">
              <h3 className="text-emerald-500 font-bold flex items-center gap-2 mb-2">
                <Check size={20} /> Import Summary
              </h3>
              <p className="text-white mb-4">{importResults.message}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface p-4 rounded-lg border border-border">
                  <p className="text-textMuted text-sm font-medium">Topics Processed</p>
                  <p className="text-2xl font-bold text-white mt-1">{importResults.topicsProcessed}</p>
                </div>
                <div className="bg-surface p-4 rounded-lg border border-border">
                  <p className="text-textMuted text-sm font-medium">Problems Created</p>
                  <p className="text-2xl font-bold text-white mt-1">{importResults.problemsCreated}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <div className="card bg-surfaceHighlight/30 border-dashed border-2">
            <h3 className="font-bold mb-3 flex items-center gap-2 text-amber-500">
               <AlertTriangle size={18} /> Format Requirements
            </h3>
            <div className="text-sm text-textMuted space-y-3">
              <p>The JSON body must contain a root <code className="text-white bg-surface px-1 py-0.5 rounded">topics</code> array.</p>
              <p>Each topic object requires:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><code className="text-white">name</code>: String</li>
                <li><code className="text-white">problems</code>: Array of objects</li>
              </ul>
              <p>Each problem object requires:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><code className="text-white">title</code>: String</li>
                <li><code className="text-white">difficulty</code>: 'easy', 'medium', 'hard'</li>
              </ul>
              <p>Optional problem fields: <code className="text-white">leetcode</code>, <code className="text-white">youtube</code>.</p>
            </div>
          </div>

          <div className="card">
             <h3 className="font-bold mb-2">Individual Management</h3>
             <p className="text-sm text-textMuted mb-4">
                CRUD operations for specific topics and problems are available via the REST API endpoints. A dedicated UI for single operations is scheduled for Phase 2.1.
             </p>
             <a
                href={API_DOCS_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1"
             >
                View Swagger Docs <FileJson size={14} />
             </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPage;
