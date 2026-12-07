"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** Turn a YouTube or Vimeo link into an autoplaying embed URL. Plain files (mp4/webm) return null. */
function embedUrl(src: string): string | null {
  const yt = src.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`;
  const vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1&title=0&byline=0&portrait=0`;
  return null;
}

/** 16:9 sales-video player. Shows a branded poster until the visitor presses play. */
export function VslPlayer({
  src,
  poster,
  title,
  length,
  chapters,
}: {
  src: string;
  poster?: string;
  title: string;
  length: string;
  chapters: string[];
}) {
  const [playing, setPlaying] = useState(false);
  const embed = src ? embedUrl(src) : null;
  const ready = Boolean(src);

  return (
    <div className="vsl__player">
      {playing && ready ? (
        embed ? (
          <iframe
            src={embed}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
          />
        ) : (
          <video src={src} poster={poster} controls autoPlay playsInline />
        )
      ) : (
        <button
          type="button"
          className="vsl__poster"
          onClick={() => ready && setPlaying(true)}
          aria-label={ready ? `Play: ${title}` : `${title} (video coming soon)`}
          aria-disabled={!ready}
          style={poster ? { backgroundImage: `url(${poster})` } : undefined}
        >
          <span className="vsl__glow" aria-hidden="true" />
          <span className="vsl__len">{length}</span>
          <span className="vsl__play" aria-hidden="true">
            <Play />
          </span>
          <span className="vsl__title">{title}</span>
          <span className="vsl__chapters" aria-hidden="true">
            {chapters.map((c, i) => (
              <span key={c}>
                <i>{i + 1}</i>
                {c}
              </span>
            ))}
          </span>
        </button>
      )}
    </div>
  );
}
