import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllMovies, getMovieByIndex } from "@/lib/movies";

export function generateStaticParams() {
  return getAllMovies().map((_, i) => ({ id: String(i) }));
}

export default async function MovieDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = parseInt(id, 10);
  const movie = getMovieByIndex(index);

  if (!movie) notFound();

  const fields: { label: string; value: string }[] = [
    { label: "导演", value: `${movie.director.name}（${movie.director.region}）` },
    { label: "年份", value: String(movie.year) },
    { label: "类型", value: movie.genre.join(" / ") },
    { label: "片长", value: `${movie.duration} 分钟` },
    { label: "国家", value: movie.region.join(" / ") },
  ];

  const colors = ["#e53935", "#ffb300", "#66bb6a", "#42a5f5", "#ec407a"];
  const accentColor = colors[index % colors.length];

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8 relative z-10">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-text-muted hover:text-red transition-colors mb-8 group"
      >
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm group-hover:shadow-md transition-shadow">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </span>
        回去看电影~
      </Link>

      {/* Crayon frame */}
      <div className="crayon-frame px-6 sm:px-10 py-10 animate-in relative">
        {/* Rainbow stripe is handled by CSS ::before */}

        {/* Poster + Info */}
        <div className="flex flex-col sm:flex-row gap-8 mb-8 pt-2">
          {/* Poster as sticker */}
          {movie.poster ? (
            <div className="shrink-0 mx-auto sm:mx-0 relative">
              <div className="tape tape-tl" style={{ background: colors[(index + 1) % colors.length] }} />
              <div className="tape tape-tr" style={{ background: colors[(index + 2) % colors.length] }} />
              <div className="detail-poster-sticker">
                <Image
                  src={movie.poster}
                  alt={`${movie.title} 海报`}
                  width={200}
                  height={300}
                  className="w-44 sm:w-48 h-auto block rounded-sm"
                  unoptimized
                />
              </div>
            </div>
          ) : (
            <div className="shrink-0 mx-auto sm:mx-0">
              <div className="detail-poster-sticker">
                <div className="w-44 sm:w-48 h-72 bg-[#f5f0e8] flex items-center justify-center rounded-sm">
                  <span className="text-5xl">🎬</span>
                </div>
              </div>
            </div>
          )}

          {/* Info */}
          <div className="flex flex-col justify-center flex-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              {movie.title}
            </h1>

            <div className="mt-3">
              <span className="rating-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01z" />
                </svg>
                <span className="text-lg">{movie.rating}</span>
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genre.map((g, i) => (
                <span
                  key={g}
                  className="genre-pill"
                  style={{
                    background: `${colors[(index + i) % colors.length]}15`,
                    color: colors[(index + i) % colors.length],
                  }}
                >
                  {g}
                </span>
              ))}
            </div>

            {/* Info table */}
            <div className="mt-6 rounded-2xl border-2 border-border overflow-hidden bg-white">
              {fields.map(({ label, value }) => (
                <div key={label} className="info-row">
                  <span className="info-label">{label}</span>
                  <span className="info-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Crayon divider */}
        <div className="flex justify-center gap-1.5 my-6">
          {colors.map((c) => (
            <div key={c} className="h-1.5 w-8 rounded-full" style={{ background: c, opacity: 0.5 }} />
          ))}
        </div>

        {/* Synopsis */}
        <section>
          <p className="section-head mb-4">
            <span>📖</span> 故事梗概 <span>📖</span>
          </p>
          <p className="text-sm text-text-muted leading-relaxed text-center max-w-xl mx-auto">
            {movie.summary}
          </p>
        </section>

        {/* Characters */}
        {movie.characters && movie.characters.length > 0 && (
          <>
            <div className="flex justify-center gap-1.5 my-6">
              {colors.map((c) => (
                <div key={c} className="h-1.5 w-8 rounded-full" style={{ background: c, opacity: 0.5 }} />
              ))}
            </div>
            <section>
              <p className="section-head mb-5">
                <span>🎭</span> 主要角色 <span>🎭</span>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {movie.characters.map((c, i) => (
                  <div
                    key={c.name}
                    className="char-card"
                    style={{ borderLeftColor: colors[(index + i) % colors.length] }}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-sm font-extrabold text-text">{c.name}</h3>
                      <span className="text-[11px] text-text-dim font-semibold">{c.actor}</span>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">{c.bio}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Footer sticker number */}
        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-text-dim bg-[#f5f0e8] rounded-full px-4 py-1.5">
            🎬 第 {index + 1} 部 / 共 {getAllMovies().length} 部
          </span>
        </div>
      </div>
    </main>
  );
}
