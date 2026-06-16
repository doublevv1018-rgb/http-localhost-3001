"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllMovies, searchMovies, type Movie } from "@/lib/movies";

const cardColors = ["card-red", "card-yellow", "card-green", "card-blue", "card-pink"];

const stickers = ["⭐", "🖍️", "☁️", "💛", "🌈", "✨", "🎬", "🍪", "🌟", "💫", "🎨", "🦸"];

function DecoStickers() {
  const positions = [
    { top: "5%", left: "3%", emoji: "⭐", size: 32, rotate: -15 },
    { top: "12%", right: "5%", emoji: "☁️", size: 36, rotate: 10 },
    { top: "30%", left: "1%", emoji: "🖍️", size: 28, rotate: -20 },
    { top: "50%", right: "2%", emoji: "💛", size: 24, rotate: 5 },
    { top: "70%", left: "2%", emoji: "🌈", size: 30, rotate: -8 },
    { top: "85%", right: "4%", emoji: "✨", size: 26, rotate: 12 },
    { top: "40%", right: "8%", emoji: "🍪", size: 22, rotate: -5 },
    { top: "60%", left: "5%", emoji: "🎬", size: 28, rotate: 15 },
  ];

  return (
    <>
      {positions.map((p, i) => (
        <span
          key={i}
          className="deco-sticker hidden lg:block"
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            fontSize: p.size,
            transform: `rotate(${p.rotate}deg)`,
            animation: `float ${3 + (i % 3)}s ease-in-out ${i * 0.3}s infinite`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </>
  );
}

function StickerCard({ movie, index }: { movie: Movie; index: number }) {
  const colorClass = cardColors[index % cardColors.length];
  const rotation = index % 3 === 0 ? "rotate-[-0.5deg]" : index % 3 === 1 ? "rotate-[0.3deg]" : "";

  return (
    <Link
      href={`/movie/${index}`}
      className={`sticker-card ${colorClass} ${rotation} animate-in`}
      style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
    >
      {/* Poster */}
      <div className="sticker-poster">
        {movie.poster ? (
          <Image src={movie.poster} alt="" fill className="object-cover" sizes="300px" unoptimized />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-4xl">🎬</div>
        )}
      </div>

      {/* Info */}
      <div className="sticker-info">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="text-[13px] font-extrabold text-text leading-tight line-clamp-1">
            {movie.title}
          </h3>
          <span className="sticker-stars shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01z" />
            </svg>
            <span className="font-bold text-[11px]">{movie.rating}</span>
          </span>
        </div>

        <p className="text-[11px] text-text-muted mb-2">{movie.director.name} · {movie.year}</p>

        <div className="flex flex-wrap gap-1">
          {movie.genre.slice(0, 2).map((g) => (
            <span key={g} className="genre-pill">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const allMovies = useMemo(() => getAllMovies(), []);
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchMovies(query), [query]);

  return (
    <main className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Decorative stickers */}
      <DecoStickers />

      {/* Header */}
      <header className="mb-10 text-center relative">
        <div className="inline-block relative">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-red">蜡笔</span>
            <span className="text-yellow">小新</span>
            <span className="text-text">电影院</span>
          </h1>
          <span className="absolute -top-3 -right-8 text-2xl" style={{ animation: "wiggle 2s ease-in-out infinite" }}>🖍️</span>
        </div>
        <p className="mt-3 text-sm text-text-muted font-semibold tracking-wide">
          {allMovies.length} 部经典电影 · 动感超人推荐 ⭐
        </p>
        {/* Crayon line decoration */}
        <div className="mt-4 flex justify-center gap-1">
          <div className="h-1 w-12 rounded-full bg-red opacity-60" />
          <div className="h-1 w-12 rounded-full bg-yellow opacity-60" />
          <div className="h-1 w-12 rounded-full bg-green opacity-60" />
          <div className="h-1 w-12 rounded-full bg-blue opacity-60" />
          <div className="h-1 w-12 rounded-full bg-pink opacity-60" />
        </div>
      </header>

      {/* Search */}
      <div className="relative mb-8 max-w-xs mx-auto">
        <svg className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="搜一搜电影名~"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-box h-11 w-full pl-11 pr-10 text-sm font-semibold text-text placeholder:text-text-dim"
        />
        {query && (
          <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dim hover:text-red" aria-label="清除">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {query && (
        <p className="mb-4 text-center text-xs font-bold text-text-muted">
          找到 {results.length} 部电影 🔍
        </p>
      )}

      {/* Card Grid - 3 columns */}
      {results.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((movie) => {
            const idx = allMovies.indexOf(movie);
            return <StickerCard key={movie.title} movie={movie} index={idx} />;
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-text-dim">
          <span className="text-5xl mb-4">😢</span>
          <p className="text-sm font-bold">没有找到电影哦~</p>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 text-center pb-8">
        <div className="flex justify-center gap-1 mb-3">
          <div className="h-1 w-8 rounded-full bg-red opacity-40" />
          <div className="h-1 w-8 rounded-full bg-yellow opacity-40" />
          <div className="h-1 w-8 rounded-full bg-green opacity-40" />
          <div className="h-1 w-8 rounded-full bg-blue opacity-40" />
          <div className="h-1 w-8 rounded-full bg-pink opacity-40" />
        </div>
        <p className="text-xs text-text-dim font-semibold">
          动感超人说了，看完这些电影你就是大人了！🦸
        </p>
      </footer>
    </main>
  );
}
