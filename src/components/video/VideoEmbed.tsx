"use client";

import { useState } from "react";
import { ExternalLink, Film, Play } from "lucide-react";
import { extractGoogleDrivePreviewUrl, extractYouTubeId } from "@/lib/utils";
import type { VideoResource } from "@/data/projects";
import { isDev } from "@/lib/env";

export function VideoEmbed({ video }: { video: VideoResource }) {
  const [activated, setActivated] = useState(false);

  if (!video.url) {
    if (!isDev) return null;
    return (
      <div className="flex aspect-video flex-col items-center justify-center border border-ivory/10 bg-charcoal p-6 text-center">
        <Film className="mb-3 h-7 w-7 text-bordeaux-soft" />
        <p className="font-serif text-xl text-ivory">{video.title}</p>
        <p className="mt-2 max-w-md text-xs text-ash">
          {video.note || "Lien vidéo non encore renseigné."}
        </p>
      </div>
    );
  }

  if (video.platform === "youtube") {
    const videoId = extractYouTubeId(video.url);
    if (!videoId) {
      return (
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between border border-ivory/15 bg-charcoal p-6 text-ivory transition-colors hover:border-bordeaux"
        >
          <span>{video.title}</span>
          <ExternalLink className="h-4 w-4 text-ash" />
        </a>
      );
    }

    return (
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-ash">{video.title}</p>
        <div className="relative aspect-video overflow-hidden border border-ivory/10 bg-charcoal">
          {activated ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setActivated(true)}
              aria-label={`Lire ${video.title}`}
              className="group relative flex h-full w-full items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                alt={video.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-obsidian/45 transition-colors group-hover:bg-obsidian/25" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-ivory/40 bg-obsidian/70 text-ivory transition-transform duration-300 group-hover:scale-110 group-hover:border-bordeaux">
                <Play className="ml-0.5 h-6 w-6" />
              </span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (video.platform === "gdrive") {
    const previewUrl = extractGoogleDrivePreviewUrl(video.url);
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-ash">{video.title}</p>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-ivory hover:text-bordeaux-soft"
          >
            Ouvrir sur Drive <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        {previewUrl && (
          <div className="aspect-video overflow-hidden border border-ivory/10 bg-charcoal">
            <iframe
              src={previewUrl}
              title={video.title}
              allow="autoplay"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
        )}
      </div>
    );
  }

  // TikTok : lien externe élégant (les URLs courtes vm.tiktok.com ne s'intègrent pas fiablement en iframe sans résolution serveur)
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between border border-ivory/15 bg-charcoal px-6 py-5 transition-colors hover:border-bordeaux"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-bordeaux-soft">TikTok</p>
        <p className="mt-1 font-serif text-2xl text-ivory">{video.title}</p>
      </div>
      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ash transition-colors group-hover:text-ivory">
        Découvrir <ExternalLink className="h-4 w-4" />
      </span>
    </a>
  );
}