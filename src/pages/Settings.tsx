import { useState } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { motion } from 'motion/react';
import { User, Shield, Bell, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Settings() {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [bio, setBio] = useState('Observer of the overlooked. Architect of enduring thoughts.');

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Settings updated successfully');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto px-4 py-20"
    >
      <h1 className="editorial-title text-5xl mb-12">Settings</h1>

      <div className="space-y-16">
        <section>
          <div className="flex items-center space-x-3 mb-8 border-b border-black/10 pb-4">
            <User size={18} className="opacity-40" />
            <h2 className="editorial-caps">Profile Information</h2>
          </div>
          
          <form onSubmit={handleUpdate} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Public Name</label>
                <input 
                  type="text" 
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-transparent border-b border-black py-2 focus:outline-none focus:border-black/40 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Email (Private)</label>
                <input 
                  type="email" 
                  value={user?.email || ''}
                  disabled
                  className="w-full bg-transparent border-b border-black/10 py-2 opacity-50 cursor-not-allowed"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Short Bio</label>
              <textarea 
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full bg-transparent border border-black/10 p-4 focus:outline-none focus:border-black transition-colors resize-none"
              />
            </div>

            <button type="submit" className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black/80 transition-colors">
              Save Changes
            </button>
          </form>
        </section>

        <section>
          <div className="flex items-center space-x-3 mb-8 border-b border-black/10 pb-4">
            <Shield size={18} className="opacity-40" />
            <h2 className="editorial-caps">Account Security</h2>
          </div>
          <div className="space-y-4">
            <button className="text-sm font-medium border-b border-black">Change Password</button>
            <p className="text-xs text-[var(--color-brand-muted)]">Manage your login credentials and connected accounts.</p>
          </div>
        </section>

        <section className="pt-8 border-t border-red-100">
           <div className="flex items-center space-x-3 mb-6 text-red-600">
            <Trash2 size={18} />
            <h2 className="editorial-caps">Danger Zone</h2>
          </div>
          <button className="text-xs font-bold uppercase tracking-widest text-red-600 border border-red-200 px-6 py-3 hover:bg-red-50 transition-colors">
            Delete Account
          </button>
        </section>
      </div>
    </motion.div>
  );
}
