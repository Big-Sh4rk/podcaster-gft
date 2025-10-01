import type { Podcast, PodcastDetail, Episode, ItunesPodcast, ItunesEpisode } from './types';

const PODCASTS_URL = 'https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json';
const PODCAST_DETAIL_BASE_URL = 'https://itunes.apple.com/lookup';

const PROXY_URL = '/api/podcasts-proxy?url=';

const fetchFromProxy = async (url: string) => {
    const response = await fetch(`${PROXY_URL}${encodeURIComponent(url)}`);
    if (!response.ok) {
        const errorBody = await response.text();
        console.error(`Error fetching from proxy for ${url}: ${response.status} ${errorBody}`);
        throw new Error(`Failed to fetch data via proxy. Status: ${response.status}`);
    }
    return response.json();
}

export const getPodcasts = async (): Promise<Podcast[]> => {
    const data = await fetchFromProxy(PODCASTS_URL);
    const feed = data.feed || {};
    if (!feed.entry) {
        console.warn("Unexpected response structure from podcasts feed:", data);
        return [];
    }
    return feed.entry.map((entry: any): Podcast => ({
      id: entry.id.attributes['im:id'],
      title: entry['im:name'].label,
      author: entry['im:artist'].label,
      imageUrl: entry['im:image'][2].label, // 170x170 image
      summary: entry.summary.label,
    }));
};

export const getPodcastDetail = async (podcastId: string): Promise<PodcastDetail | null> => {
    const podcasts = await getPodcasts();
    const podcastFromList = podcasts.find(p => p.id === podcastId);
    
    if (!podcastFromList) return null;

    const detailUrl = `${PODCAST_DETAIL_BASE_URL}?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=100`;
    
    const detailData = await fetchFromProxy(detailUrl);

    if (!detailData.results || detailData.results.length === 0) {
        return null;
    }

    const podcastInfo = detailData.results[0] as ItunesPodcast;
    
    const episodes: Episode[] = detailData.results
        .slice(1)
        .filter((episode: any) => episode.wrapperType === 'podcastEpisode')
        .map((episode: ItunesEpisode): Episode => ({
            id: episode.trackId,
            title: episode.trackName,
            date: episode.releaseDate,
            duration: episode.trackTimeMillis,
            description: episode.description || 'No description available.',
            audioUrl: episode.episodeUrl,
        }));

    return {
        id: String(podcastInfo.collectionId),
        title: podcastInfo.collectionName,
        author: podcastInfo.artistName,
        imageUrl: podcastInfo.artworkUrl600,
        summary: podcastFromList.summary || 'No summary available.',
        episodes,
    };
};
