"use client";
import { useState } from 'react';
import Image from 'next/image';

export default function GamerLife({ games }) {
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'
  const [filter, setFilter] = useState('All'); // 'All', 'Completed', 'Started', 'Not Started'
  const [searchQuery, setSearchQuery] = useState('');

  // Sort games by title alphabetically
  const sortedGames = [...games].sort((a, b) => a.title.localeCompare(b.title));

  const filteredGames = sortedGames.filter((game) => {
    if (searchQuery && !game.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filter === 'All') return true;
    if (filter === 'Completed') return game.completion === 100;
    if (filter === 'Started') return game.completion > 0 && game.completion < 100;
    if (filter === 'Not Started') return game.completion === 0;
    return true;
  });

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#E6AF2E]/10 rounded-lg">
            <svg className="w-6 h-6 text-[#E6AF2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#FBFFFE] tracking-tight">Gamer Life</h2>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#001e1c] border border-[#FBFFFE]/10 text-[#FBFFFE] text-sm rounded-lg focus:ring-[#E6AF2E] focus:border-[#E6AF2E] block w-full sm:w-48 pl-9 p-2 outline-none placeholder:text-[#FBFFFE]/50"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-[#FBFFFE]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#001e1c] border border-[#FBFFFE]/10 text-[#FBFFFE] text-sm rounded-lg focus:ring-[#E6AF2E] focus:border-[#E6AF2E] block p-2 outline-none"
          >
            <option value="All">All Games</option>
            <option value="Completed">Completed</option>
            <option value="Started">Started</option>
            <option value="Not Started">Not Started</option>
          </select>

          <div className="flex bg-[#001e1c] border border-[#FBFFFE]/10 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('card')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'card' ? 'bg-[#E6AF2E] text-[#001514] shadow-sm' : 'text-[#FBFFFE]/60 hover:text-[#FBFFFE]'}`}
              title="Card View"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-[#E6AF2E] text-[#001514] shadow-sm' : 'text-[#FBFFFE]/60 hover:text-[#FBFFFE]'}`}
              title="List View"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {filteredGames.length === 0 ? (
        <div className="text-center text-[#FBFFFE]/60 py-12">
          No games found for this filter.
        </div>
      ) : (
        <div className={viewMode === 'card' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" : "flex flex-col space-y-4"}>
          {filteredGames.map((game) => (
            viewMode === 'card' ? (
              <div key={game.id} className="group relative rounded-2xl overflow-hidden bg-[#001e1c] border border-[#FBFFFE]/10 hover:border-[#E6AF2E]/50 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#E6AF2E]/10 flex flex-col h-full">
                {/* Game Cover */}
                <div className="relative h-48 w-full bg-[#001514] overflow-hidden shrink-0">
                  <Image
                    src={game.cover}
                    alt={game.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 blur-sm brightness-50 group-hover:blur-none group-hover:brightness-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001e1c] via-transparent to-transparent opacity-100 group-hover:opacity-70 transition-opacity"></div>

                  {/* Rating at the top right */}
                  <div className="absolute top-3 right-3 bg-[#001514]/80 backdrop-blur-md px-2 py-1 rounded-full flex items-center space-x-1 border border-[#FBFFFE]/10 z-10">
                    <span className="text-[#E6AF2E] text-sm shrink-0">★</span>
                    <span className="text-xs font-bold text-[#FBFFFE]">{game.evaluation}/5</span>
                  </div>
                </div>

                {/* Game Content */}
                <div className="p-5 flex flex-col flex-1 relative z-10 -mt-8 bg-gradient-to-b from-transparent to-[#001e1c] pt-8">
                  <h3 className="text-lg font-bold text-[#FBFFFE] mt-2 mb-2 leading-tight">{game.title}</h3>

                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6AF2E] bg-[#E6AF2E]/10 px-2 py-0.5 rounded-full">
                      {game.platform}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FBFFFE] bg-[#FBFFFE]/10 px-2 py-0.5 rounded-full">
                      {game.style}
                    </span>
                  </div>

                  <p className="text-sm text-[#FBFFFE]/80 mb-4 flex-1 line-clamp-2">
                    {game.description}
                  </p>

                  {/* Objectives for Card */}
                  {game.objectives && game.objectives.length > 0 && (
                    <div className="mb-4">
                      <div className="space-y-1.5">
                        {game.objectives.slice(0, 3).map((obj, i) => (
                          <div key={i} className="flex items-start gap-2 text-[11px]">
                            {obj.completed ? (
                              <svg className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-3.5 h-3.5 text-[#FBFFFE]/50 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )}
                            <span className={`line-clamp-1 ${obj.completed ? "text-[#FBFFFE]/50 line-through" : "text-[#FBFFFE]"}`}>{obj.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs font-medium pt-3 border-t border-[#FBFFFE]/10 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[#FBFFFE]/60">Completion</span>
                      <span className="text-[#E6AF2E] font-bold text-sm">{game.completion}%</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[#FBFFFE]/60">Playtime</span>
                      <span className="text-[#E6AF2E] font-bold text-sm">{game.hoursPlayed} hrs</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div key={game.id} className="group relative flex flex-col sm:flex-row rounded-2xl overflow-hidden bg-[#001e1c] border border-[#FBFFFE]/10 hover:border-[#E6AF2E]/50 transition duration-300 hover:shadow-xl hover:shadow-[#E6AF2E]/10">
                {/* Game Cover */}
                <div className="relative h-48 sm:h-auto sm:w-56 sm:shrink-0 bg-[#001514] overflow-hidden">
                  <Image
                    src={game.cover}
                    alt={game.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 blur-sm brightness-50 group-hover:blur-none group-hover:brightness-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#001e1c] via-transparent to-transparent opacity-100 group-hover:opacity-70 transition-opacity hidden sm:block"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001e1c] via-transparent to-transparent opacity-100 group-hover:opacity-70 transition-opacity sm:hidden"></div>

                  {/* Rating at the top right */}
                  <div className="absolute top-3 right-3 sm:left-3 sm:right-auto bg-[#001514]/80 backdrop-blur-md px-2 py-1 rounded-full flex items-center space-x-1 border border-[#FBFFFE]/10 z-10">
                    <span className="text-[#E6AF2E] text-sm shrink-0">★</span>
                    <span className="text-xs font-bold text-[#FBFFFE]">{game.evaluation}/5</span>
                  </div>
                </div>

                {/* Game Content */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 relative z-10 bg-[#001e1c]">
                  <h3 className="text-xl font-bold text-[#FBFFFE] mb-2 leading-tight">{game.title}</h3>

                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6AF2E] bg-[#E6AF2E]/10 px-2 py-0.5 rounded-full">
                      {game.platform}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FBFFFE] bg-[#FBFFFE]/10 px-2 py-0.5 rounded-full">
                      {game.style}
                    </span>
                    <span className="text-[10px] font-bold text-[#FBFFFE]/60 border border-[#FBFFFE]/15 px-2 py-0.5 rounded-full">
                      {game.releaseDate}
                    </span>
                  </div>

                  <p className="text-sm text-[#FBFFFE]/80 mb-4 flex-1">
                    {game.description}
                  </p>

                  {/* Objectives for List */}
                  {game.objectives && game.objectives.length > 0 && (
                    <div className="mb-4">
                      <p className="text-[10px] font-bold text-[#FBFFFE]/50 mb-1.5 uppercase tracking-wider">Objectives</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                        {game.objectives.map((obj, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs">
                            {obj.completed ? (
                              <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4 text-[#FBFFFE]/50 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )}
                            <span className={obj.completed ? "text-[#FBFFFE]/50 line-through" : "text-[#FBFFFE]"}>{obj.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-8 text-xs font-medium pt-4 border-t border-[#FBFFFE]/10 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[#FBFFFE]/60 mb-1">Completion</span>
                      <span className="text-[#E6AF2E] font-bold text-sm">{game.completion}%</span>
                    </div>
                    <div className="flex flex-col text-right sm:text-left">
                      <span className="text-[#FBFFFE]/60 mb-1">Playtime</span>
                      <span className="text-[#E6AF2E] font-bold text-sm">{game.hoursPlayed} hrs</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      )}
    </section>
  );
}
