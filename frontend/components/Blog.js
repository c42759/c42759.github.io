'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

export default function Blog({ posts }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredPosts = useMemo(() => {
    if (!posts || posts.length === 0) return [];
    const now = isClient ? new Date() : null;
    const query = searchQuery.trim().toLowerCase();

    return [...posts]
      .filter((post) => {
        if (now) {
          const postDate = post.date.includes('T') ? new Date(post.date) : new Date(post.date + 'T00:00:00');
          if (postDate > now) return false;
        }
        if (!query) return true;
        const titleMatch = post.title?.toLowerCase().includes(query);
        const excerptMatch = post.excerpt?.toLowerCase().includes(query);
        return titleMatch || excerptMatch;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [posts, isClient, searchQuery]);

  if (!posts || posts.length === 0) return null;

  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-12 mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#E6AF2E]/10 rounded-lg shrink-0">
            <svg className="w-6 h-6 text-[#E6AF2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#FBFFFE] tracking-tight">Recent Blog Posts</h2>
        </div>

        <div className="relative w-full sm:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#FBFFFE]/50">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search posts..."
            aria-label="Search blog posts by title or excerpt"
            className="w-full pl-9 pr-8 py-2 bg-[#001e1c] text-sm text-[#FBFFFE] rounded-xl border border-[#FBFFFE]/10 focus:outline-none focus:border-[#E6AF2E] focus:ring-1 focus:ring-[#E6AF2E] transition-all placeholder:text-[#FBFFFE]/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#FBFFFE]/50 hover:text-[#FBFFFE]"
              aria-label="Clear search"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        {filteredPosts.length === 0 ? (
          <div className="p-8 text-center bg-[#001e1c] rounded-2xl border border-[#FBFFFE]/10">
            <p className="text-[#FBFFFE]/80">
              No posts found matching &ldquo;<span className="font-semibold text-[#E6AF2E]">{searchQuery}</span>&rdquo;.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-3 text-xs font-semibold text-[#E6AF2E] hover:underline cursor-pointer"
            >
              Clear search filter
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group block p-6 bg-[#001e1c] rounded-2xl border border-[#FBFFFE]/10 hover:border-[#E6AF2E]/50 hover:bg-[#001e1c]/80 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-3">
                <h3 className="text-xl font-bold text-[#FBFFFE] group-hover:text-[#E6AF2E] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <time className="text-xs font-medium text-[#FBFFFE]/60 shrink-0 mt-1 md:mt-0">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>

              <p className="text-[#FBFFFE]/80 leading-relaxed mb-4">
                {post.excerpt}
              </p>

              <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-[#E6AF2E] hover:text-[#E6AF2E]/80 transition-colors group-hover:translate-x-1 duration-300">
                Read article
                <svg className="ml-1 w-4 h-4" transform="rotate(0)" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
