import { Events, useAnalytics } from "@/lib";
import type { Recording } from "@/lib/swrFetchers";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useCallback, useState } from "react";

export const MemberContent = ({ videos }: { videos?: Recording[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set());
  const { trackEvent } = useAnalytics();

  const isCurrentLoaded = loadedVideos.has(currentIndex);

  const handleLoadVideo = useCallback(() => {
    trackEvent(Events.CONTENT.VIDEO_LOAD, {
      selected: videos![currentIndex].title,
    });

    setLoadedVideos((prev) => new Set(prev).add(currentIndex));
  }, [currentIndex]);

  const handlePrevious = useCallback(() => {
    if (!videos?.length) return;
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  }, [videos?.length]);

  const handleNext = useCallback(() => {
    if (!videos?.length) return;
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  }, [videos?.length]);

  const handleThumbnailClick = useCallback((index: number) => {
    trackEvent(Events.CONTENT.VIDEO_TILE_CLICK, undefined);
    setCurrentIndex(index);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!videos?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-6xl mb-4">🎬</p>
        <h3 className="leading-tight text-xl font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
          No Recordings Available Yet
        </h3>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-md">
          Conference recordings will appear here once they are uploaded. Check
          back after the next conference session.
        </p>
      </div>
    );
  }

  const currentVideo = videos[currentIndex];

  return (
    <div className="mx-auto w-full md:px-6 lg:px-8 max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="flex flex-col gap-2 text-center mb-8">
        <h2 className="leading-tight text-2xl font-bold text-zinc-800 dark:text-white">
          Conference Recordings
        </h2>
        <p className="text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
          Catch up on sessions you missed or revisit your favorite
          presentations. Browse through our archive of past conference
          recordings below.
        </p>
      </div>

      {/* Main Video Player */}
      <div className="flex flex-col rounded-lg border bg-white dark:bg-black mb-6 overflow-hidden shadow-lg border border-zinc-200 dark:border-zinc-700">
        <div className="flex flex-1 flex-col p-0">
          <div className="relative pb-[56.25%] bg-zinc-900 dark:bg-zinc-950 overflow-hidden">
            {!isCurrentLoaded ? (
              // Placeholder State - prevents iframe preloading
              <div
                onClick={handleLoadVideo}
                role="group"
                className="group absolute inset-0 flex items-center justify-center cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-t from-black/48 via-transparent to-transparent" />
                <div className="flex flex-col gap-4 items-center z-[10]">
                  <div className="flex w-20 h-20 rounded-full bg-white/92 items-center justify-center shadow-lg transition-transform group-hover:[transform:scale(1.1)]">
                    <Play className="shrink-0 size-8 text-zinc-800 ml-1 dark:text-zinc-200" />
                  </div>
                  <p className="text-white text-sm font-medium">
                    Click to play
                  </p>
                </div>
              </div>
            ) : currentVideo.source === "upload" ? (
              <video
                src={currentVideo.url ?? undefined}
                controls
                autoPlay
                preload="metadata"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "black",
                }}
              />
            ) : (
              <iframe
                title={currentVideo.title}
                src={currentVideo.url ?? undefined}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
          </div>

          {/* Video Info */}
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="leading-tight text-xl font-semibold text-zinc-800 dark:text-white mb-1">
                  {currentVideo.title || "Untitled Session"}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  {formatDate(currentVideo.date)}
                </p>
              </div>
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                {currentIndex + 1} of {videos.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          type="button"
          onClick={handlePrevious}
          aria-label="Previous video"
          className="btn btn-outline"
        >
          <ChevronLeft className="shrink-0 size-5" />
          Previous
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next video"
          className="btn btn-outline"
        >
          Next
          <ChevronRight className="shrink-0 size-5" />
        </button>
      </div>

      {/* Thumbnail Strip */}
      {videos.length > 1 && (
        <div className="border-t border-zinc-200 dark:border-zinc-700 pt-6">
          <h4 className="leading-tight text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
            All Recordings ({videos.length})
          </h4>
          <div className="flex gap-3 overflow-x-auto pb-4">
            {videos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => handleThumbnailClick(index)}
                className={`shrink-0 w-48 rounded-lg overflow-hidden transition-all border-2 hover:opacity-100 ${index === currentIndex ? "border-blue-500 dark:border-blue-400" : "border-transparent"} ${index === currentIndex ? "opacity-100" : "opacity-70"}`}
              >
                <div className="flex bg-zinc-800 dark:bg-zinc-900 aspect-[16/9] items-center justify-center">
                  <Play className="shrink-0 size-8 text-white/48" />
                </div>
                <div className="p-2 bg-zinc-50 dark:bg-zinc-800 text-left">
                  <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 line-clamp-1">
                    {video.title || "Untitled"}
                  </p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    {formatDate(video.date)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Helper Text */}
      <p className="text-center text-sm text-zinc-400 dark:text-zinc-500 mt-6">
        Having trouble viewing? Try refreshing the page or contact support.
      </p>
    </div>
  );
};

export default MemberContent;
