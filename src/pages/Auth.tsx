import { useState } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn();
    toast.success(isLogin ? 'Welcome back' : 'Welcome to Chronicle');
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-12">
          <div className="text-4xl font-serif font-bold tracking-tighter mb-4">CHRONICLE.</div>
          <h2 className="editorial-caps">{isLogin ? 'Member Login' : 'Join the Collective'}</h2>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-transparent border-b border-black py-2 focus:outline-none focus:border-black/40 transition-colors"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-transparent border-b border-black py-2 focus:outline-none focus:border-black/40 transition-colors"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-black/90 transition-colors mt-4"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-black/10 text-center">
          <p className="text-xs uppercase tracking-widest opacity-40 mb-4">
            {isLogin ? "Don't have an account?" : "Already a member?"}
          </p>
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs font-bold uppercase tracking-[0.2em] border-b border-black"
          >
            {isLogin ? 'Join Collective' : 'Log In Instead'}
          </button>
        </div>
        
        {/* Social Login Mock */}
        <div className="mt-8">
          <button 
            onClick={handleAuth}
            className="w-full border border-black/10 py-3 flex items-center justify-center space-x-2 text-[10px] uppercase tracking-widest font-bold hover:bg-black/5 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
