/** One shelf a provider offers, such as a genre or a curated list. */
export interface Shelf {
  id: string;
  title: string;
}

/** How a provider plays its films: its own file URLs (download allowed), or its own player. */
export type Playback = "files" | "embed";

/** A film as a browse or search listing shows it. */
export interface Film {
  providerId: string;
  id: string;
  title: string;
  year: string | null;
  poster: string;
  genres: string[];
  directors: string[];
  cast: string[];
  publicDomain: boolean | null;
  minutes: number | null;
}

/** One playable part of a film, in playback order. */
export interface FilmPart {
  providerId: string;
  url: string;
  label: string;
  duration: number | null;
}

/** A film with everything its page and player need. */
export interface FilmDetails extends Film {
  runtime: string | null;
  description: string;
  parts: FilmPart[];
}

/** One page of browse or search results. */
export interface FilmPage {
  films: Film[];
  page: number;
  total: number;
  hasMore: boolean;
}

/** A catalogue of films behind one interface. */
export interface Provider {
  readonly id: string;
  readonly name: string;
  readonly homepage: string;
  readonly playback: Playback;
  load?(): Promise<void>;
  shelves(locale?: string): Shelf[];
  browse(shelfId: string, page?: number): Promise<FilmPage>;
  search(query: string, page?: number): Promise<FilmPage>;
  film(id: string): Promise<FilmDetails>;
}
