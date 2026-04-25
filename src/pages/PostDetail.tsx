import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_POSTS } from '@/src/lib/mockData';
import { formatDate } from '@/src/lib/utils';
import { CommentSection } from '@/src/components/CommentSection';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Bookmark } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = MOCK_POSTS.find(p => p.id === id);
  // Ideally this would be fetched from Firestore
  const [comments, setComments] = useState<any[]>([]);

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="editorial-title text-4xl mb-8">Chronicle not found.</h2>
        <button onClick={() => navigate('/')} className="editorial-caps border-b border-black">Return Home</button>
      </div>
    );
  }

  const handleAddComment = async (content: string) => {
    const newComment = {
      id: Date.now().toString(),
      postId: post.id,
      authorId: 'user1',
      authorName: 'You',
      content,
      createdAt: Date.now()
    };
    setComments([newComment, ...comments]);
    toast.success('Thought added to discussion');
  };

  return (
    <motion.article 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-32 bg-white"
    >
      {/* Breadcrumb Header */}
      <div className="max-w-4xl mx-auto px-4 py-8 flex items-center gap-2 text-sm text-slate-500 border-b border-slate-100 mb-12">
        <Link to="/" className="hover:text-indigo-600 transition-colors">Dashboard</Link>
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path>
        </svg>
        <span className="text-slate-900 font-medium">{post.title}</span>
      </div>

      <header className="max-w-4xl mx-auto px-4 mb-16">
        <div className="flex items-center gap-2 mb-6">
          {post.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase rounded border border-indigo-100">
              {tag}
            </span>
          ))}
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-[1.1]">
          {post.title}
        </h1>
        
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
            {post.authorPhoto && <img src={post.authorPhoto} alt={post.authorName} className="w-full h-full object-cover" />}
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">{post.authorName}</div>
            <div className="text-xs text-slate-500 font-medium">{formatDate(post.publishedAt)}</div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {post.coverImage && (
        <div className="max-w-5xl mx-auto px-4 mb-20">
          <div className="aspect-[21/9] overflow-hidden bg-slate-50 rounded-2xl border border-slate-200 shadow-sm">
            <img 
              src={post.coverImage} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4">
        <div className="prose prose-slate lg:prose-lg max-w-none text-slate-600 leading-relaxed space-y-6">
           <p className="text-lg">Body content exploring the delicate intersection of geometry and interface design. Minimalist design is as much about what you omit as what you include.</p>
           
           <div className="p-6 bg-slate-50 border-l-4 border-indigo-500 italic text-xl text-slate-800 rounded-r-lg">
             "Design is not what it looks like and feels like. Design is how it works."
           </div>

           <p>Geometric balance creates stability. In this piece, we dive deep into how Django's architecture provides the solid foundation needed for these ethereal interfaces.</p>
        </div>
      </div>

      {/* Comments */}
      <CommentSection 
        postId={post.id} 
        comments={comments} 
        onAddComment={handleAddComment} 
      />
    </motion.article>
  );
}
