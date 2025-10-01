import { PodcastDetailProvider } from '@/context/PodcastDetailContext';
import { ReactNode } from 'react';

export default function PodcastDetailLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { podcastId: string };
}) {
  return (
    <PodcastDetailProvider podcastId={params.podcastId}>
        {children}
    </PodcastDetailProvider>
  );
}
