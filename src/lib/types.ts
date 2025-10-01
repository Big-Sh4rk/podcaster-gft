export interface Podcast {
  id: string;
  title: string;
  author: string;
  imageUrl: string;
  summary: string;
}

export interface Episode {
  id: number;
  title: string;
  date: string;
  duration: number;
  description: string;
  audioUrl: string;
}

export interface PodcastDetail extends Podcast {
  episodes: Episode[];
}

export interface ItunesPodcast {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl600: string;
}

export interface ItunesEpisode {
  trackId: number;
  trackName: string;
  releaseDate: string;
  trackTimeMillis: number;
  description: string;
  episodeUrl: string;
}
