'use client';

import { usePodcastDetail } from '@/context/PodcastDetailContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound, useParams } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

export default function EpisodeDetailPage() {
  const params = useParams<{ episodeId: string }>();
  const { podcast, isLoading } = usePodcastDetail();

  if (isLoading || !podcast) {
    return (
        <Card className="shadow-md">
            <CardHeader>
                <Skeleton className="h-8 w-3/4 mb-4"/>
                <Skeleton className="h-5 w-1/2"/>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-12 w-full mt-6" />
            </CardContent>
        </Card>
    );
  }

  const episode = podcast.episodes.find((ep) => String(ep.id) === params.episodeId);

  if (!episode) {
    return notFound();
  }

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">{episode.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          className="prose prose-sm max-w-none text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: episode.description }}
        />
        <audio controls className="w-full" src={episode.audioUrl}>
          Your browser does not support the audio element.
        </audio>
      </CardContent>
    </Card>
  );
}
