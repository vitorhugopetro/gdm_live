// Página de podcasts da Rádio GDM Live Radio — rota /podcasts.
// Fase 1: cada episódio toca por embed do YouTube (youtubeId).
//
// Fase 1: cada episódio toca por embed do YouTube (youtubeId).
// O GDM Cast também pode ser ouvido pela playlist completa (embed
// videoseries) — novos episódios aparecem sozinhos quando entram na
// playlist, sem novo deploy.
// NÃO importar useRadioStream nem GDM_WEB_PLAYLIST aqui: esta página
// não toca no player de músicas. Na Fase 2, trocar o iframe por um
// <audio src={episode.audioUrl}> próprio, pausando a rádio antes.

import { useMemo, useState } from "react";
import {
  PODCAST_EPISODES,
  PODCAST_PLAYLISTS,
  PODCAST_SERIES,
  episodesBySeries,
  latestEpisode,
  type PodcastSeries,
} from "../config/podcasts";

function formatDateBR(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function PodcastsPage() {
  const [series, setSeries] = useState<PodcastSeries>("gdm-cast");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const episodes = useMemo(() => episodesBySeries(series), [series]);
  const featured = latestEpisode("gdm-cast");
  const selected =
    episodes.find((e) => e.id === selectedId) ?? episodes[0] ?? featured;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header>
        <h1>Podcasts — A Palavra de Deus todos os dias</h1>
        <p>
          GDM Cast ao meio-dia, Palavra da Manhã às 7h, Série Salvação às
          13h, vídeo de oração às 15h e versículos às 18h e à meia-noite.
          Ouça quando quiser, direto no site — a rádio de músicas continua
          tocando 24h.
        </p>
      </header>

      {/* Destaque: último GDM Cast */}
      {featured && (
        <section aria-label="Último episódio do GDM Cast">
          <h2>🎙️ GDM Cast — episódio mais recente</h2>
          <p>
            {featured.title} · {formatDateBR(featured.date)} ·{" "}
            {featured.durationLabel} · {featured.verse}
          </p>
          {featured.youtubeId && (
            <iframe
              title={featured.title}
              src={`https://www.youtube.com/embed/${featured.youtubeId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", aspectRatio: "16 / 9", border: 0 }}
            />
          )}
          <p>
            <a href={featured.youtubeUrl} target="_blank" rel="noreferrer">
              Ver no YouTube
            </a>{" "}
            ·{" "}
            <a
              href={PODCAST_PLAYLISTS.gdmCastGraca}
              target="_blank"
              rel="noreferrer"
            >
              Playlist completa do GDM Cast
            </a>
          </p>
        </section>
      )}

      {/* Abas por série */}
      <nav aria-label="Séries de podcasts">
        {PODCAST_SERIES.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={series === s.id}
            onClick={() => {
              setSeries(s.id);
              setSelectedId(null);
            }}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <section>
        <h2>
          {PODCAST_SERIES.find((s) => s.id === series)?.label} —{" "}
          {PODCAST_SERIES.find((s) => s.id === series)?.schedule}
        </h2>
        <p>
          {PODCAST_SERIES.find((s) => s.id === series)?.description}
        </p>

        {selected?.youtubeId && (
          <iframe
            title={selected.title}
            src={`https://www.youtube.com/embed/${selected.youtubeId}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ width: "100%", aspectRatio: "16 / 9", border: 0 }}
          />
        )}
        {selected && !selected.youtubeId && (
          <p>
            Episódio pronto em áudio — o vídeo no YouTube ainda não foi
            localizado/confirmado para este dia. Ouça pelo link abaixo quando
            disponível.
          </p>
        )}

        <ul>
          {episodes.map((ep) => (
            <li key={ep.id}>
              <button type="button" onClick={() => setSelectedId(ep.id)}>
                <strong>{ep.title}</strong> · {formatDateBR(ep.date)} ·{" "}
                {ep.durationLabel} · {ep.verse}
              </button>
              {ep.verseText && <p>{ep.verseText}</p>}
              <p>
                {ep.youtubeUrl && (
                  <a href={ep.youtubeUrl} target="_blank" rel="noreferrer">
                    YouTube
                  </a>
                )}{" "}
                {ep.instagramUrl && (
                  <a href={ep.instagramUrl} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                )}{" "}
                {ep.facebookUrl && (
                  <a href={ep.facebookUrl} target="_blank" rel="noreferrer">
                    Facebook
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>
          Rádio GDM Live Radio — música, fé e inspiração, 24 horas com você.
          <br />
          <a href="https://gdmlr.web.app/">Voltar para a rádio</a>
        </p>
      </footer>
    </main>
  );
}
