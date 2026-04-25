import { Link } from 'react-router-dom';
import { Post } from '@/src/types';
import { formatDate, truncate } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface PostCardProps {
  post: Post;
  variant?: 'featured' | 'standard' | 'minimal';
}

export function PostCard({ post, variant = 'standard' }: PostCardProps) {
  if (variant === 'featured') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-sm hover:shadow-md transition-shadow"
      >
        <Link to={`/post/${post.id}`} className="overflow-hidden bg-slate-50 aspect-[16/10]">
          {post.coverImage ? (
            <img 
              src={post.coverImage} 
              alt={post.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-200 font-bold text-4xl">
              INKWELL
            </div>
          )}
        </Link>
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-6">
            <span className="px-2 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase rounded border border-indigo-100">
              {post.tags[0] || 'Uncategorized'}
            </span>
          </div>
          <Link to={`/post/${post.id}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight group-hover:text-indigo-600 transition-colors">
              {post.title}
            </h2>
          </Link>
          <p className="text-slate-600 mb-8 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex items-center space-x-4 pt-6 border-t border-slate-100">
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              {post.authorPhoto ? (
                <img src={post.authorPhoto} alt={post.authorName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-slate-400">
                   {post.authorName.charAt(0)}
                </div>
              )}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">{post.authorName}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">{formatDate(post.publishedAt)}</div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase rounded border border-indigo-100">
          {post.tags[0] || 'Article'}
        </span>
      </div>
      <Link to={`/post/${post.id}`}>
        <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors leading-snug">
          {post.title}
        </h3>
      </Link>
      <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed">
        {post.excerpt}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="text-[10px] font-bold text-slate-800">{post.authorName}</div>
        <div className="text-[10px] text-slate-400 uppercase">{formatDate(post.publishedAt)}</div>
      </div>
    </motion.div>
  );
}
