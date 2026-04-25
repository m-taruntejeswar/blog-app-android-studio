import { Post } from '@/src/types';

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'The Art of Slow Living in a Fast-Paced Digital World',
    excerpt: 'In an era defined by instant gratification and constant connectivity, the philosophy of slow living offers a radical alternative for the modern soul.',
    content: '<p>Body content goes here...</p>',
    authorId: 'auth1',
    authorName: 'Eleanor Vance',
    publishedAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2,
    coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1600',
    tags: ['Philosophy', 'Lifestyle'],
    status: 'published'
  },
  {
    id: '2',
    title: 'Minimalist Architecture: Finding Space in Complexity',
    excerpt: 'Exploring how modern architects are using subtractive design to create environments that breathe and inspire.',
    content: '<p>Body content goes here...</p>',
    authorId: 'auth2',
    authorName: 'Julian Thorne',
    publishedAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000 * 5,
    coverImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1000',
    tags: ['Architecture', 'Design'],
    status: 'published'
  },
  {
    id: '3',
    title: 'The Resurgence of Analog Photography',
    excerpt: 'Why a new generation is turning back to film in an increasingly high-definition digital landscape.',
    content: '<p>Body content goes here...</p>',
    authorId: 'auth3',
    authorName: 'Sarah Jenkins',
    publishedAt: Date.now() - 86400000 * 7,
    updatedAt: Date.now() - 86400000 * 7,
    coverImage: 'https://images.unsplash.com/photo-1452784444945-3f422708fe5e?auto=format&fit=crop&q=80&w=1000',
    tags: ['Culture', 'Photography'],
    status: 'published'
  },
  {
    id: '4',
    title: 'Future of Sustainable Urban Planning',
    excerpt: 'How cities are evolving to meet the challenges of the next century through green infrastructure.',
    content: '<p>Body content goes here...</p>',
    authorId: 'auth1',
    authorName: 'Eleanor Vance',
    publishedAt: Date.now() - 86400000 * 10,
    updatedAt: Date.now() - 86400000 * 10,
    coverImage: 'https://images.unsplash.com/photo-1449156059431-787c5b7ad99c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Urbanism', 'Environment'],
    status: 'published'
  }
];
