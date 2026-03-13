import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = ({ size = 24, text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4 text-textMuted">
    <Loader2 size={size} className="animate-spin text-primary" />
    {text && <p className="text-sm font-medium animate-pulse">{text}</p>}
  </div>
);

export const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <Loader size={40} />
  </div>
);
