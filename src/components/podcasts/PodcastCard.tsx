import Link from "next/link";
import Image from "next/image";
import type { Podcast } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";

interface PodcastCardProps {
  podcast: Podcast;
}

export function PodcastCard({ podcast }: PodcastCardProps) {
  return (
    <Link href={`/podcast/${podcast.id}`} className="group relative">
      <Card className="h-full transform transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
        <CardContent className="relative -mt-12 flex flex-col items-center p-6 pt-20 text-center">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-36 h-36">
            <Image
              src={podcast.imageUrl}
              alt={podcast.title}
              width={144}
              height={144}
              className="rounded-full object-cover shadow-lg transition-shadow duration-300 group-hover:shadow-2xl w-full h-full"
            />
          </div>
          <h3 className="mt-4 font-semibold uppercase tracking-wide text-foreground truncate w-full">
            {podcast.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Author: {podcast.author}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
