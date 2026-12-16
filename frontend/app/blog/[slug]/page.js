import Link from 'next/link';
import blogData from '@/data/blog.json';
import { notFound } from 'next/navigation';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import fs from 'fs';
import path from 'path';

export async function generateStaticParams() {
  return blogData.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  let content = post.content;
  if (post.content_file) {
    const filePath = path.join(process.cwd(), 'data', 'blog', post.content_file);
    content = fs.readFileSync(filePath, 'utf8');
  }

  return (
    <div className="min-h-screen bg-[#001514] text-[#FBFFFE] font-sans selection:bg-[#E6AF2E] selection:text-[#001514] pb-20">
      <main className="flex flex-col items-center pt-12 px-6">
        <Link href="/blog/" className="self-start md:ml-auto md:mr-auto md:w-full md:max-w-4xl text-[#E6AF2E] flex items-center mb-10 hover:underline">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Blog
        </Link>

        <article className="w-full max-w-4xl mx-auto bg-[#001e1c] p-8 md:p-12 rounded-3xl shadow-sm border border-[#FBFFFE]/10">
          <header className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-[#FBFFFE] mb-4 tracking-tight">
              {post.title}
            </h1>
            <div className="flex items-center text-[#FBFFFE]/60 font-medium mt-4">
              <time>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>
          </header>
          
          <div className="prose prose-lg prose-invert max-w-none text-[#FBFFFE]/80 leading-relaxed">
            <MarkdownRenderer content={content} />
          </div>
        </article>
      </main>
    </div>
  );
}
