"use client";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/cjs/styles/prism';

export default function MarkdownRenderer({ content }) {
  // Ensure any literal "\n" characters from the JSON string are converted to real line breaks
  const processedContent = content?.replace(/\\n/g, '\n');

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      components={{
        p({ children, ...props }) {
          return <p className="mb-4 whitespace-pre-line" {...props}>{children}</p>;
        },
        code({ node, inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');

          return !inline && match ? (
            <SyntaxHighlighter
              style={oneDark}
              language={match[1]}
              PreTag="div"
              className="!rounded-xl overflow-hidden my-6 !bg-[#001e1c] border border-[#FBFFFE]/15 shadow-sm"
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          ) : (
            <code className={`${className} bg-[#FBFFFE]/10 px-1.5 py-0.5 rounded text-[#E6AF2E] text-sm font-mono`} {...props}>
              {children}
            </code>
          );
        }
      }}
    >
      {processedContent}
    </ReactMarkdown>
  );
}
