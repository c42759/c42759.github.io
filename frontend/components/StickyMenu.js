"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sections = [
  { id: 'home', href: '/', label: '', icon: true },
  { id: 'professional-path', href: '/professional-path', label: 'Professional Path', icon: false },
  { id: 'educational-path', href: '/educational-path', label: 'Educational Path', icon: false },
  { id: 'setup', href: '/setup', label: 'My Setup', icon: false },
  { id: 'blog', href: '/blog', label: 'Blog', icon: false },
  { id: 'gallery', href: '/gallery', label: 'Gallery', icon: false },
  { id: 'gaming', href: '/gaming', label: 'Gamer Life', icon: false },
];

export default function StickyMenu() {
  const pathname = usePathname();

  return (
    <div className="sticky top-4 z-50 flex justify-center w-full px-4 mb-8 pointer-events-none transition-all duration-300">
      <nav className="pointer-events-auto bg-[#001514]/85 backdrop-blur-md border border-[#FBFFFE]/15 shadow-lg rounded-full px-2 py-2 flex flex-wrap justify-center items-center gap-1 sm:gap-2">
        {sections.map((section) => {
          // If the pathname starts with the section's href, it is active
          // Note: for home ('/'), it should only be active if pathname is exactly '/'
          const isActive = section.href === '/'
            ? pathname === '/'
            : pathname.startsWith(section.href);

          return (
            <Link
              key={section.id}
              href={section.href}
              className={`
                rounded-full text-sm font-medium transition-colors duration-300 flex items-center justify-center
                ${section.icon
                  ? 'w-9 h-9 p-0 bg-[#001514]'
                  : `px-3 py-2 ${isActive
                      ? 'bg-[#E6AF2E] text-[#001514] font-semibold'
                      : 'text-[#FBFFFE] hover:bg-[#FBFFFE]/10'
                    }`
                }
              `}
            >
              {section.icon ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" className="w-5 h-5" role="img" aria-label="Símbolo c42759.dev">
                  <rect width="16" height="16" rx="3" fill="#001514"/>
                  <path d="M2 9Q2 8 3 8H5L8.7 4.3Q9.1 3.9 9.8 3.9H11Q12 3.9 12 4.9V6.2Q12 7 11 7H10L6.5 10.5Q6 11 5.3 11H3Q2 11 2 10Z" fill="#FBFFFE"/>
                  <path d="M10 10H11Q12 10 12 9V8.6Q12 8.25 12.5 8.25H13.4Q14 8.25 14 8.8V10.1Q14 13 11.1 13H9.8Q9 13 9 12.25V10.8Q9 10 10 10Z" fill="#E6AF2E"/>
                </svg>
              ) : null}
              {section.label ? <span>{section.label}</span> : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
