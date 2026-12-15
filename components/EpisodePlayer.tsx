"use client";

// Lecteur d'épisode : vidéo YouTube + chapitres cliquables + transcription synchronisée.
// Aucune dépendance externe : utilise l'API IFrame de YouTube.

import { useEffect, useRef, useState } from "react";
import type { Episode } from "@/lib/episodes/tulipomanie-1637";

// Partie de l'API IFrame de YouTube utilisée ici
type YTPlayer = {
  getCurrentTime?: () => number;
  seekTo?: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo?: () => void;
  destroy?: () => void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    options: { videoId: string; playerVars?: Record<string, string | number>; events?: { onReady?: () => void } },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function loadYouTubeApi(): Promise<YTNamespace> {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) return resolve(window.YT);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT as YTNamespace);
    };
    if (!document.getElementById("youtube-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "youtube-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
  });
}

const deuxChiffres = (n: number) => String(n).padStart(2, "0");

export default function EpisodePlayer({ episode }: { episode: Episode }) {
  // Cadre de la vidéo : YouTube remplace l'élément cible par son iframe,
  // on crée donc la cible à chaque montage à l'intérieur de ce cadre.
  const frameRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [current, setCurrent] = useState(0);
  const [showTranscript, setShowTranscript] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;
    const frame = frameRef.current;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !frame) return;
      const cible = document.createElement("div");
      frame.appendChild(cible);
      playerRef.current = new YT.Player(cible, {
        videoId: episode.youtubeId,
        playerVars: { rel: 0, cc_lang_pref: "fr", hl: "fr", playsinline: 1 },
        events: {
          onReady: () => {
            timer = setInterval(() => {
              const t = playerRef.current?.getCurrentTime?.() ?? 0;
              let idx = 0;
              episode.chapters.forEach((c, i) => {
                if (t >= c.start) idx = i;
              });
              setCurrent(idx);
            }, 500);
          },
        },
      });
    });
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      playerRef.current?.destroy?.();
      playerRef.current = null;
      if (frame) frame.innerHTML = "";
    };
  }, [episode.youtubeId, episode.chapters]);

  const seek = (seconds: number) => {
    const p = playerRef.current;
    if (!p?.seekTo) return;
    p.seekTo(seconds, true);
    p.playVideo?.();
    frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      {/* Bandeau : titre et vidéo */}
      <section className="bg-gradient-to-br from-[#0B1F3A] to-[#163A6B] text-white">
        <div className="mx-auto max-w-5xl px-6 pb-14 pt-10 sm:pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6AC54] sm:text-sm">
            {episode.series} — Épisode {deuxChiffres(episode.number)}
          </p>
          <h1 className="mt-3 break-words text-4xl font-black leading-tight sm:text-5xl">{episode.title}</h1>
          <p className="mt-2 text-xl italic text-[#D6AC54]">{episode.subtitle}</p>
          <p className="mt-3 text-sm text-white/70">
            {episode.author} · {formatTime(episode.durationSeconds)} · Sous-titres disponibles
          </p>

          <div
            ref={frameRef}
            className="relative mt-8 aspect-video overflow-hidden rounded-2xl border-2 border-[#D6AC54]/50 bg-[#050d22] shadow-2xl [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full"
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-8 px-6 py-12">
        <p className="text-lg leading-relaxed text-[#374151]">{episode.description}</p>

        {/* Chapitres */}
        <nav aria-label="Chapitres" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-5 text-2xl font-black text-[#0B1F3A]">Chapitres</h2>
          <ol className="grid gap-2 md:grid-cols-2">
            {episode.chapters.map((c, i) => {
              const actif = i === current;
              return (
                <li key={c.number}>
                  <button
                    type="button"
                    onClick={() => seek(c.start)}
                    aria-current={actif ? "true" : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left transition ${
                      actif
                        ? "border-[#D6AC54] bg-[#D6AC54]/10 text-[#0B1F3A]"
                        : "border-slate-200 text-[#0B1F3A] hover:border-[#163A6B]/40 hover:bg-[#EEF4FA]"
                    }`}
                  >
                    <span className="text-sm tabular-nums text-slate-500">{formatTime(c.start)}</span>
                    <span className="font-bold text-[#B8892E]">{deuxChiffres(c.number)}</span>
                    <span className="font-medium">{c.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Transcription */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-[#0B1F3A]">Transcription</h2>
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              aria-expanded={showTranscript}
              className="rounded-full border border-[#163A6B]/30 px-4 py-1.5 text-sm font-semibold text-[#163A6B] transition hover:bg-[#EEF4FA]"
            >
              {showTranscript ? "Masquer" : "Afficher"}
            </button>
          </div>
          {showTranscript &&
            episode.chapters.map((c, i) => (
              <article
                key={c.number}
                className={`mt-4 border-l-4 py-1 pl-4 transition ${i === current ? "border-[#D6AC54]" : "border-transparent"}`}
              >
                <h3 className="mb-2 mt-4 text-lg font-bold text-[#0B1F3A]">
                  <button
                    type="button"
                    onClick={() => seek(c.start)}
                    className="tabular-nums text-[#B8892E] hover:underline"
                    aria-label={`Lire à partir de ${formatTime(c.start)}`}
                  >
                    {formatTime(c.start)}
                  </button>{" "}
                  {deuxChiffres(c.number)}. {c.title}
                </h3>
                {c.paragraphs.map((p, k) => (
                  <p key={k} className="mb-3 leading-relaxed text-[#374151]">
                    {p}
                  </p>
                ))}
              </article>
            ))}
        </section>

        {/* Références */}
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-5 text-2xl font-black text-[#0B1F3A]">Références</h2>
          <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-[#374151] marker:text-[#B8892E]">
            {episode.references.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
