import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { login } from '../services/authService';
import { toast } from 'react-toastify';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await login({ email, password });
      loginUser(data.token, data.user);
      toast.success('Successfully logged in');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  // Demo user helper function
  const setDemoCredentials = () => {
    setEmail('student@email.com');
    setPassword('student123');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="card max-w-md w-full animate-in zoom-in-95 duration-300">
        
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-primary/20 flex items-center justify-center rounded-xl border border-primary/50 mb-4">
            <LogIn className="text-primary w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-textMuted bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-textMuted mt-2">Log in to track your DSA preparation</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-textMuted ml-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-textMuted">
                <Mail size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field pl-10"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-textMuted ml-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-textMuted">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-10 pr-10"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-textMuted hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center">
              <input
                id="remember_me"
                type="checkbox"
                className="h-4 w-4 bg-surfaceHighlight border-border rounded text-primary focus:ring-primary focus:ring-opacity-25"
              />
              <label htmlFor="remember_me" className="ml-2 block text-sm text-textMuted">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-primary hover:text-primaryHover">
                Forgot password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary flex justify-center items-center py-2.5 mt-6"
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Logging in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-textMuted mb-4">Want to test the app? Use demo credential buttons below:</p>
          <div className="flex justify-center flex-col sm:flex-row gap-2">
             <button 
               onClick={setDemoCredentials} 
               className="text-xs px-3 py-1.5 bg-surfaceHighlight hover:bg-border rounded text-white transition-colors"
             >
               Load Student Demo
             </button>
             <button 
               onClick={() => { setEmail('admin@email.com'); setPassword('admin123'); }} 
               className="text-xs px-3 py-1.5 bg-surfaceHighlight hover:bg-border rounded text-white transition-colors"
             >
               Load Admin Demo
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
