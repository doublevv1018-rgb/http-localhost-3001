import moviesData from "@/data/movies.json";

export interface Character {
  name: string;
  actor: string;
  bio: string;
}

export interface Movie {
  title: string;
  director: { name: string; region: string };
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
  poster?: string;
  characters?: Character[];
}

const movies: Movie[] = (moviesData as { movies: Movie[] }).movies;

export function getAllMovies(): Movie[] {
  return movies;
}

export function getMovieByIndex(index: number): Movie | undefined {
  return movies[index];
}

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return movies;
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}
