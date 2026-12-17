export default function EmbeddedVideo({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col rounded-lg border bg-white dark:bg-black ${className}`}
    >
      <div className="flex flex-1 flex-col p-6">
        <iframe
          className="mx-auto"
          title="Candidate video"
          src={src}
          width="100%"
          allow="autoplay"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
