import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/src/contexts/AuthContext';
import { Menu, X, Plus, Search, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Latest', href: '/latest' },
    { name: 'Categories', href: '/categories' },
  ];

  return (
    <nav className="border-b border-slate-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </div>
            <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
              Inkwell
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  location.pathname === link.href 
                    ? "bg-slate-100 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-50"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-slate-500 hover:text-slate-900 transition-colors p-2 rounded-md hover:bg-slate-50">
              <Search size={20} />
            </button>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/editor" 
                  className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Plus size={16} />
                    <span>New Post</span>
                  </span>
                </Link>
                <div className="relative group">
                  <button className="flex items-center space-x-2">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full border border-slate-200" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-500 text-xs font-bold">
                        {user.displayName?.charAt(0) || 'U'}
                      </div>
                    )}
                  </button>
                  <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-2 w-48 flex flex-col">
                      <Link to={`/profile/${user.uid}`} className="px-3 py-2 text-sm text-slate-700 rounded-md hover:bg-slate-50">Profile</Link>
                      <Link to="/settings" className="px-3 py-2 text-sm text-slate-700 rounded-md hover:bg-slate-50">Settings</Link>
                      <button 
                        onClick={() => signOut()}
                        className="px-3 py-2 text-sm text-red-600 rounded-md hover:bg-red-50 text-left"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link 
                to="/auth" 
                className="px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-100 rounded-md hover:bg-indigo-50 transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="opacity-60">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden border-t border-black/10 bg-[var(--color-brand-light)] py-4 px-4 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm uppercase tracking-widest font-medium opacity-60"
              >
                {link.name}
              </Link>
            ))}
            {user ? (
              <div className="pt-4 border-t border-black/10 space-y-4">
                <Link to="/editor" onClick={() => setIsOpen(false)} className="block text-sm uppercase tracking-widest font-medium opacity-60">Write Post</Link>
                <Link to={`/profile/${user.uid}`} onClick={() => setIsOpen(false)} className="block text-sm uppercase tracking-widest font-medium opacity-60">Profile</Link>
                <button onClick={() => { signOut(); setIsOpen(false); }} className="block text-sm uppercase tracking-widest font-medium text-red-600">Sign Out</button>
              </div>
            ) : (
              <Link to="/auth" onClick={() => setIsOpen(false)} className="block text-sm uppercase tracking-widest font-bold">Sign In</Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-white border-t border-black/10 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="text-4xl font-serif font-bold tracking-tighter mb-6">
              CHRONICLE.
            </div>
            <p className="text-[var(--color-brand-muted)] max-w-sm leading-relaxed">
              A curated space for long-form thoughts, deep dives, and daily observations. 
              We believe in the power of the written word.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40">Section</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/latest" className="hover:underline">Latest</Link></li>
              <li><Link to="/categories" className="hover:underline">Categories</Link></li>
              <li><Link to="/about" className="hover:underline">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40">Legal</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/privacy" className="hover:underline">Privacy</Link></li>
              <li><Link to="/terms" className="hover:underline">Terms</Link></li>
              <li><Link to="/cookies" className="hover:underline">Cookies</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">
            © {new Date().getFullYear()} Chronicle Media Group.
          </p>
          <div className="flex space-x-6 opacity-40">
            {/* Social links placeholder */}
          </div>
        </div>
      </div>
    </footer>
  );
}
