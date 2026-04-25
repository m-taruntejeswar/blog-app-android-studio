import { MOCK_POSTS } from '@/src/lib/mockData';
import { PostCard } from '@/src/components/PostCard';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';

export default function ListingPage() {
  const location = useLocation();
  const isLatest = location.pathname === '/latest';
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <header className="mb-20 text-center">
        <div className="editorial-caps mb-4">{isLatest ? 'Chronology' : 'Collections'}</div>
        <h1 className="editorial-title text-6xl md:text-8xl">
          {isLatest ? 'The Latest' : 'Categories'}
        </h1>
      </header>

      {isLatest ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_POSTS.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           {['Culture', 'Design', 'Architecture', 'Philosophy'].map(cat => (
             <div key={cat} className="group relative aspect-[16/6] bg-black text-white p-12 flex items-center justify-center overflow-hidden cursor-pointer">
                <div className="relative z-10 text-4xl font-serif group-hover:scale-110 transition-transform duration-500">{cat}</div>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
             </div>
           ))}
        </div>
      )}
    </div>
  );
}
