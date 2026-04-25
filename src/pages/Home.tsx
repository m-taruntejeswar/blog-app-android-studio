import { PostCard } from '@/src/components/PostCard';
import { MOCK_POSTS } from '@/src/lib/mockData';
import { motion } from 'motion/react';

export default function Home() {
  const featuredPost = MOCK_POSTS[0];
  const recentPosts = MOCK_POSTS.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Featured Header */}
      <section>
        <PostCard post={featuredPost} variant="featured" />
      </section>

      {/* Main Content Area with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Post Grid */}
        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Recent Insights</h2>
            <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Sidebar Activity */}
        <aside className="w-full lg:w-80 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Trending Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['Design', 'Philosophy', 'Dev', 'Art', 'Minimalism'].map(tag => (
                <span key={tag} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 cursor-pointer transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Recent Comments</h3>
            <div className="space-y-4">
              {[
                { name: 'Elena Holmes', text: 'Great insights on the grid system!', av: 'EH', color: 'bg-pink-100 text-pink-700' },
                { name: 'Arlo Miller', text: 'How would this apply to mobile?', av: 'AM', color: 'bg-blue-100 text-blue-700' }
              ].map(comment => (
                <div key={comment.name} className="flex gap-3 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                  <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center text-[10px] font-bold ${comment.color}`}>
                    {comment.av}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{comment.name}</p>
                    <p className="text-xs text-slate-500 leading-snug mt-0.5">{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full py-2 text-xs font-medium text-slate-500 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
              View All Activity
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
