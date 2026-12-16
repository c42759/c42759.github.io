'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

export default function LatestPosts({ posts }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const visiblePosts = useMemo(() => {
    if (!posts || posts.length === 0) return [];
    const now = isClient ? new Date() : null;

    return [...posts]
      .filter((post) => {
        if (now) {
          const postDate = post.date.includes('T') ? new Date(post.date) : new Date(post.date + 'T00:00:00');
          if (postDate > now) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 4);
  }, [posts, isClient]);

  if (!posts || posts.length === 0) return null;

  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-16 border-t border-[#FBFFFE]/10">

      <h2 className="text-2xl md:text-3xl font-bold text-[#FBFFFE] mb-8 text-center font-sans relative inline-block left-1/2 -translate-x-1/2">
        Latest Blog Posts
        <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#E6AF2E] rounded-full opacity-70"></span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between p-6 bg-[#001e1c] rounded-2xl border border-[#FBFFFE]/10 hover:border-[#E6AF2E]/50 hover:bg-[#001e1c]/80 transition-all duration-300"
            >
              <div>
                <time className="text-xs font-medium text-[#FBFFFE]/60 block mb-2">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
                <h3 className="text-xl font-bold text-[#FBFFFE] group-hover:text-[#E6AF2E] transition-colors mb-3 line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-[#FBFFFE]/80 leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-[#E6AF2E] hover:text-[#E6AF2E]/80 transition-colors group-hover:translate-x-1 duration-300 mt-auto pt-4">
                Read article
                <svg className="ml-1 w-4 h-4" transform="rotate(0)" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </article>
          ))}
      </div>
    </section>
  );
}
