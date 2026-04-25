import { useState } from 'react';
import { Comment } from '@/src/types';
import { formatDate } from '@/src/lib/utils';
import { useAuth } from '@/src/contexts/AuthContext';
import { MessageSquare, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
  onAddComment: (content: string) => Promise<void>;
}

export function CommentSection({ comments, onAddComment }: CommentSectionProps) {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || submitting) return;

    try {
      setSubmitting(true);
      await onAddComment(newComment);
      setNewComment('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-20 pt-20 border-t border-black/10">
      <div className="flex items-center space-x-3 mb-10">
        <MessageSquare size={20} className="opacity-40" />
        <h3 className="text-xl font-serif font-bold">Discussion ({comments.length})</h3>
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-12">
          <div className="relative">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Join the conversation..."
              className="w-full bg-white border border-black/10 p-4 min-h-[120px] focus:outline-none focus:border-black transition-colors resize-none placeholder:opacity-40 text-sm"
              maxLength={1000}
            />
            <div className="absolute bottom-4 right-4">
              <button
                type="submit"
                disabled={!newComment.trim() || submitting}
                className="bg-black text-white p-2 rounded-full disabled:opacity-30 transition-opacity"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
          <div className="mt-2 text-right text-[10px] uppercase tracking-widest opacity-40">
            {newComment.length} / 1000
          </div>
        </form>
      ) : (
        <div className="bg-black/5 p-8 text-center mb-12">
          <p className="text-sm uppercase tracking-widest opacity-60 mb-4 font-medium">Please sign in to join the discussion</p>
          <button className="text-xs uppercase tracking-widest font-bold border-b-2 border-black inline-block">
            Sign In
          </button>
        </div>
      )}

      <div className="space-y-12">
        <AnimatePresence initial={false}>
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex space-x-4"
            >
              <div className="w-10 h-10 rounded-full bg-black/5 border border-black/10 flex-shrink-0 overflow-hidden">
                {comment.authorPhoto ? (
                  <img src={comment.authorPhoto} alt={comment.authorName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center opacity-20">
                    <MessageSquare size={16} />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest">{comment.authorName}</span>
                  <span className="text-[10px] uppercase opacity-40 tracking-widest">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="text-[var(--color-brand-muted)] leading-relaxed text-sm">
                  {comment.content}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {comments.length === 0 && (
          <div className="text-center py-10 opacity-30 italic text-sm">
            No comments yet. Be the first to start the discussion.
          </div>
        )}
      </div>
    </div>
  );
}
