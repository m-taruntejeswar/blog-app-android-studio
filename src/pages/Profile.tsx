import { useParams, Link } from 'react-router-dom';
import { MOCK_POSTS } from '@/src/lib/mockData';
import { PostCard } from '@/src/components/PostCard';
import { motion } from 'motion/react';
import { User, Settings, Mail, MapPin } from 'lucide-react';

export default function Profile() {
  const { id } = useParams();
  const userPosts = MOCK_POSTS.filter(p => p.authorId === id);
  
  // Mock profile data
  const profile = {
    displayName: 'Eleanor Vance',
    bio: 'Observer of the overlooked. Architect of enduring thoughts. Based in the space between bytes.',
    location: 'Digital Nomad',
    joined: 'October 2023',
    photoURL: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 py-20"
    >
      <header className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24 items-center">
        <div className="flex justify-center md:justify-start">
          <div className="w-48 h-48 rounded-full border-2 border-black p-2">
            <img 
              src={profile.photoURL} 
              alt={profile.displayName} 
              className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
        </div>
        <div className="md:col-span-2 space-y-6 text-center md:text-left">
          <div>
            <h1 className="editorial-title text-6xl mb-2">{profile.displayName}</h1>
            <div className="editorial-caps opacity-40">Contributor Since {profile.joined}</div>
          </div>
          <p className="text-xl font-serif text-[var(--color-brand-muted)] leading-relaxed max-w-xl italic">
            "{profile.bio}"
          </p>
          <div className="flex items-center justify-center md:justify-start space-x-8 opacity-40 text-[10px] uppercase tracking-widest font-bold">
            <div className="flex items-center space-x-2">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} />
              <span>Contact</span>
            </div>
            <Link to="/settings" className="flex items-center space-x-2 hover:text-black transition-colors">
              <Settings size={14} />
              <span>Settings</span>
            </Link>
          </div>
        </div>
      </header>

      <section>
        <div className="flex items-center justify-between mb-12 pb-4 border-b border-black/10">
          <h2 className="editorial-caps">Published Chronicles ({userPosts.length})</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
          {userPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </motion.div>
  );
}
