"use client";

import { useState } from "react";
import { usePodcastDetail } from "@/context/PodcastDetailContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EpisodesTable } from "@/components/podcasts/EpisodesTable";
import { Skeleton } from "@/components/ui/skeleton";
import type { Episode } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

function EpisodePlayer({ episode }: { episode: Episode }) {
  const [isAudioLoading, setIsAudioLoading] = useState(false);

  return (
    <div className="p-2" onClick={(e) => e.stopPropagation()}>
      <h2 className="text-xl font-bold mb-4">{episode.title}</h2>
      <div
        className="prose prose-sm max-w-none text-muted-foreground mb-6"
        dangerouslySetInnerHTML={{ __html: episode.description }}
      />
      {isAudioLoading && (
        <div className="space-y-2">
          <Skeleton className="h-10 w-full rounded-md" />
          <p className="text-sm text-center text-muted-foreground">
            Loading audio...
          </p>
        </div>
      )}
      <audio
        controls
        className={`w-full rounded-md ${isAudioLoading ? "hidden" : "block"}`}
        src={episode.audioUrl}
        onWaiting={() => setIsAudioLoading(true)}
        onPlaying={() => setIsAudioLoading(false)}
        onClick={(e) => e.stopPropagation()}
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default function PodcastEpisodesPage() {
  const { podcast, isLoading } = usePodcastDetail();
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEpisodeSelect = (episode: Episode) => {
    setSelectedEpisode(episode);
    setIsDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      const audioElements = document.getElementsByTagName("audio");
      for (let i = 0; i < audioElements.length; i++) {
        const audio = audioElements[i];
        audio.pause();
        audio.src = "";
      }
      setSelectedEpisode(null);
    }
    setIsDialogOpen(open);
  };

  if (isLoading || !podcast) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-6">
        <Card className="shadow-md">
          <CardContent className="p-6">
            <Skeleton className="w-full aspect-square rounded-lg mb-4" />
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card className="shadow-md">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
          </Card>
          <Card className="shadow-md">
            <CardContent className="p-6 space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-6 py-8 mx-8">
      {/* Tarjeta del Podcast */}
      <Card className="shadow-md h-fit">
        <CardContent className="p-6">
          <img
            src={podcast.imageUrl}
            alt={podcast.title}
            className="w-full aspect-square object-cover rounded-lg mb-4"
          />
          <h1 className="text-xl font-bold mb-2">{podcast.title}</h1>
          <p className="text-sm text-muted-foreground italic mb-4">
            by {podcast.author}
          </p>
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold mb-2">Description:</h3>
            <p className="text-sm text-muted-foreground">{podcast.summary}</p>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Episodios */}
      <div className="space-y-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-xl font-bold">
              Episodes: {podcast.episodes.length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="shadow-md">
          <CardContent className="p-0">
            <EpisodesTable
              episodes={podcast.episodes}
              onEpisodeSelect={handleEpisodeSelect}
            />
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="max-w-2xl">
          {selectedEpisode ? (
            <>
              <DialogHeader>
                <DialogTitle>Playing Episode</DialogTitle>
                <DialogDescription>Listen to this episode</DialogDescription>
              </DialogHeader>
              <EpisodePlayer episode={selectedEpisode} />
            </>
          ) : (
            <div className="p-6 text-center">Loading episode...</div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
