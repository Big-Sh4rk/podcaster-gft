"use client";

import { useState, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PodcastCard } from "@/components/podcasts/PodcastCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { getPodcasts } from "@/lib/api";

export default function HomePage() {
  const [filter, setFilter] = useState("");

  const { data: podcasts, isLoading } = useQuery({
    queryKey: ["podcasts-top-100"],
    queryFn: getPodcasts,
    staleTime: 1000 * 60 * 5,
  });

  const filteredPodcasts = useMemo(() => {
    if (!podcasts) return [];
    const lowercasedFilter = filter.toLowerCase();
    return podcasts.filter(
      (podcast) =>
        podcast.title.toLowerCase().includes(lowercasedFilter) ||
        podcast.author.toLowerCase().includes(lowercasedFilter)
    );
  }, [podcasts, filter]);

  const [podcastCount, setPodcastCount] = useState(0);
  useEffect(() => {
    if (podcasts) {
      setPodcastCount(filteredPodcasts.length);
    }
  }, [podcasts, filteredPodcasts]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-end gap-4">
        <Badge variant="default" className="text-sm">
          {podcastCount}
        </Badge>
        <Input
          type="search"
          placeholder="Filter podcasts..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-xs"
          aria-label="Filter podcasts by title or author"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center space-y-3 relative -mt-12 pt-20"
            >
              <Skeleton className="h-36 w-36 rounded-full absolute -top-0" />
              <div className="h-full w-full pt-20 flex flex-col items-center">
                <Skeleton className="h-36 w-full rounded-lg" />
                <Skeleton className="h-4 w-4/5 mt-4" />
                <Skeleton className="h-4 w-3/5 mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 py-24 gap-x-6 gap-y-28 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredPodcasts.map((podcast) => (
            <PodcastCard key={podcast.id} podcast={podcast} />
          ))}
        </div>
      )}
    </div>
  );
}
