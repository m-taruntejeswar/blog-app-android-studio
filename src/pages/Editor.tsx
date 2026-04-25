import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RichTextEditor } from '@/src/components/RichTextEditor';
import { useAuth } from '@/src/contexts/AuthContext';
import { motion } from 'motion/react';
import { Save, Eye, Settings, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  const handleSave = async (status: 'draft' | 'published') => {
    if (!title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    
    toast.success(`Chronicle saved as ${status}`);
    navigate('/');
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 py-12 md:py-20"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-200 gap-8">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{id ? 'Editing Post' : 'New Post'}</div>
          <h1 className="text-3xl font-bold text-slate-900">Compose Piece</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => handleSave('draft')}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Save Draft
          </button>
          <button 
            onClick={() => handleSave('published')}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md shadow-sm hover:bg-indigo-700 transition-colors"
          >
            Publish Post
          </button>
        </div>
      </header>

      <div className="flex gap-6">
        <div className="flex-1 space-y-6">
          {/* Main Editor Area */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-8 space-y-6">
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="The Evolution of Minimal Interface Design"
                className="w-full text-4xl font-bold border-none outline-none text-slate-900 placeholder:text-slate-200"
              />
              <RichTextEditor 
                content={content} 
                onChange={setContent} 
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings Area */}
        <aside className="w-80 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Post Settings</h3>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-500">Cover Image</label>
                <div 
                  onClick={() => {
                    const url = window.prompt('Enter image URL');
                    if (url) setCoverImage(url);
                  }}
                  className="group relative aspect-[16/9] bg-slate-50 border border-slate-200 rounded-md overflow-hidden flex items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  {coverImage ? (
                    <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={24} className="text-slate-300" />
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-500">Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs rounded border border-indigo-100 flex items-center gap-1">
                      {tag}
                      <button onClick={() => setTags(tags.filter(t => t !== tag))} className="hover:text-indigo-900">×</button>
                    </span>
                  ))}
                </div>
                <input 
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="+ Add"
                  className="text-xs text-slate-900 px-3 py-2 bg-slate-50 border border-slate-200 rounded-md outline-none focus:border-indigo-300"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
