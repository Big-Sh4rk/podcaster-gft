import type { Episode } from "@/lib/types";
import { formatDuration } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface EpisodesTableProps {
  episodes: Episode[];
  onEpisodeSelect: (episode: Episode) => void;
}

export function EpisodesTable({
  episodes,
  onEpisodeSelect,
}: EpisodesTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="font-bold text-base text-foreground">
              Title
            </TableHead>
            <TableHead className="font-bold text-base text-foreground">
              Date
            </TableHead>
            <TableHead className="text-right font-bold text-base text-foreground">
              Duration
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {episodes.map((episode, index) => (
            <TableRow
              key={episode.id}
              className={index % 2 === 0 ? "bg-secondary/40" : ""}
            >
              <TableCell className="font-medium">
                <Button
                  variant="link"
                  onClick={() => onEpisodeSelect(episode)}
                  className="text-primary hover:underline p-0 h-auto"
                >
                  {episode.title}
                </Button>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(episode.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                })}
              </TableCell>
              <TableCell className="text-right text-muted-foreground">
                {formatDuration(episode.duration)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
