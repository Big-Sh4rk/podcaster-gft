"use client";

import { createContext, useContext, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import type { PodcastDetail } from "@/lib/types";
import { getPodcastDetail } from "@/lib/api";

interface PodcastDetailContextType {
  podcast: PodcastDetail | undefined | null;
  isLoading: boolean;
}

const PodcastDetailContext = createContext<
  PodcastDetailContextType | undefined
>(undefined);

export function PodcastDetailProvider({
  podcastId,
  children,
}: {
  podcastId: string;
  children: ReactNode;
}) {
  const { data: podcast, isLoading } = useQuery({
    queryKey: ["podcast", podcastId],
    queryFn: () => getPodcastDetail(podcastId),
    staleTime: 1000 * 60 * 60 * 24, // Cache for 24 hours
  });

  const contextValue = { podcast, isLoading };

  return (
    <PodcastDetailContext.Provider value={contextValue}>
      {children}
    </PodcastDetailContext.Provider>
  );
}

export function usePodcastDetail() {
  const context = useContext(PodcastDetailContext);
  if (context === undefined) {
    throw new Error(
      "usePodcastDetail must be used within a PodcastDetailProvider"
    );
  }
  return context;
}
