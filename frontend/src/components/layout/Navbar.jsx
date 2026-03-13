import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Menu, X, LogOut, LayoutDashboard, User, BookOpen, BarChart2, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logoutUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If not authenticated, we only show minimum if needed, but normally Navbar is inside protected layout
  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Profile', path: '/profile', icon: <User size={18} /> },
    { name: 'Topics', path: '/topics', icon: <BookOpen size={18} /> },
    { name: 'Progress', path: '/progress', icon: <BarChart2 size={18} /> },
  ];

  if (user?.role === 'admin') {
    navLinks.push({ name: 'Admin', path: '/admin', icon: <Shield size={18} /> });
  }

  const NavItem = ({ name, path, icon, mobile }) => (
    <NavLink
      to={path}
      onClick={() => mobile && setIsMobileMenuOpen(false)}
      className={({ isActive }) =>
        `flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
          isActive 
            ? 'bg-primary/10 text-primary' 
            : 'text-textMuted hover:bg-surfaceHighlight hover:text-white'
        }`
      }
    >
      {icon}
      <span>{name}</span>
    </NavLink>
  );

  return (
    <nav className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50">
                <span className="text-primary font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-textMuted bg-clip-text text-transparent">
                Prep Tracker
              </span>
            </div>
            {/* Desktop Menu */}
            <div className="hidden md:ml-10 md:flex md:space-x-4">
              {navLinks.map((link) => (
                <NavItem key={link.path} {...link} />
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm font-medium text-textMuted">
              Hi, <span className="text-white">{user?.name?.split(' ')[0]}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-textMuted hover:bg-danger/10 hover:text-danger transition-colors group"
            >
              <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-textMuted hover:text-white p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavItem key={link.path} {...link} mobile />
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-3 py-3 rounded-lg text-danger hover:bg-danger/10 transition-colors mt-4"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
