// Dados da seção de podcasts da Rádio GDM Live Radio
// Fase 1: episódios tocados por embed do YouTube (youtubeId).
// Fase 1: episódios tocados por embed do YouTube (youtubeId).
// Fase 2: preencher `audioUrl` com "/audio/podcast/<arquivo>.mp3" quando os
// MP3s estiverem em frontend/dist/audio/podcast/ (só via PC do Vitor).
// NÃO misturar estes episódios em webPlaylist.ts — o player de músicas é
// 100% acoplado a GDM_WEB_PLAYLIST e os episódios entrariam na rotação 24h.
//
// Fonte: inventário no disco em 2026-12-09 ~15:50 (ls + ffprobe) e run-logs.
// Links incluídos somente quando encontrados em run-logs/legendas.

export type PodcastSeries =
  | "gdm-cast"
  | "palavra-da-manha"
  | "serie-salvacao"
  | "video-motivacional"
  | "versiculos";

export interface PodcastEpisode {
  id: string; // ex.: "gdm-cast-2026-12-09-2-corintios"
  series: PodcastSeries;
  seriesLabel: string;
  date: string; // YYYY-MM-DD
  title: string;
  verse: string; // referência NVT
  verseText?: string;
  durationSeconds: number;
  durationLabel: string;
  /** ID do vídeo no YouTube (canal Graça Digital Music, quando houver). */
  youtubeId?: string;
  youtubeUrl?: string;
  youtubePersonalUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  /** Caminho do arquivo-fonte no workspace (não hospedado). */
  localAudioFile?: string;
  /** Fase 2: "/audio/podcast/<arquivo>.mp3". Manter vazio na Fase 1. */
  audioUrl?: string;
  coverUrl?: string;
}

export const PODCAST_PLAYLISTS = {
  gdmCastGraca: "https://www.youtube.com/playlist?list=PLFSVbJMKYxIA",
  gdmCastPessoal: "https://www.youtube.com/playlist?list=PLYXCMTtoZOAM",
  salvacaoGraca: "https://www.youtube.com/playlist?list=PLN96gLIO97xM",
} as const;

export const PODCAST_EPISODES: PodcastEpisode[] = [
  // ---- GDM Cast (12h, ~9 min) ----
  {
    id: "gdm-cast-2026-12-07-romanos",
    series: "gdm-cast",
    seriesLabel: "GDM Cast",
    date: "2026-12-07",
    title: "Episódio 01 — Romanos",
    verse: "Romanos 3:23-24",
    durationSeconds: 561,
    durationLabel: "9min21s",
    youtubeId: "cH2IxXt4FXk",
    youtubeUrl: "https://www.youtube.com/watch?v=cH2IxXt4FXk",
    youtubePersonalUrl: "https://www.youtube.com/watch?v=AoquvdfVnVA",
    instagramUrl: "https://www.instagram.com/reel/18119074823333572/",
    facebookUrl: "https://facebook.com/reel/1688506469480973/",
    localAudioFile:
      "workspace/gdm-cast/episodios/2026-12-07-romanos/episodio.mp3",
    coverUrl: "/images/player-album-art.jpg",
  },
  {
    id: "gdm-cast-2026-12-08-1-corintios",
    series: "gdm-cast",
    seriesLabel: "GDM Cast",
    date: "2026-12-08",
    title: "Episódio 02 — 1 Coríntios",
    verse: "1 Coríntios 1:18; 13:4-7; 13:13; 15:3-4",
    durationSeconds: 566,
    durationLabel: "9min26s",
    youtubeId: "LE3kMCqa6RQ",
    youtubeUrl: "https://www.youtube.com/watch?v=LE3kMCqa6RQ",
    youtubePersonalUrl: "https://www.youtube.com/watch?v=19ur-dYBaR8",
    instagramUrl: "https://www.instagram.com/reel/DgsTrXbpE_P/",
    facebookUrl: "https://facebook.com/reel/1416630426977245/",
    localAudioFile:
      "workspace/gdm-cast/episodios/2026-12-08-1-corintios/episodio.mp3",
    coverUrl: "/images/player-album-art.jpg",
  },
  {
    id: "gdm-cast-2026-12-09-2-corintios",
    series: "gdm-cast",
    seriesLabel: "GDM Cast",
    date: "2026-12-09",
    title: "Episódio 03 — 2 Coríntios",
    verse: "2 Coríntios 1:3-4; 5:1; 5:17; 5:20-21; 12:9",
    durationSeconds: 575,
    durationLabel: "9min35s",
    youtubeId: "8lo6skua3Vs",
    youtubeUrl: "https://www.youtube.com/watch?v=8lo6skua3Vs",
    youtubePersonalUrl: "https://www.youtube.com/watch?v=wtHSGjnQIOs",
    instagramUrl: "https://www.instagram.com/reel/Dgu4zEuO7fD/",
    facebookUrl: "https://facebook.com/reel/3735176253304047/",
    localAudioFile:
      "workspace/gdm-cast/episodios/2026-12-09-2-corintios/episodio.mp3",
    coverUrl: "/images/player-album-art.jpg",
  },

  // ---- Palavra da Manhã (7h, ~1 min) ----
  {
    id: "palavra-manha-2026-12-07-joao-3-16",
    series: "palavra-da-manha",
    seriesLabel: "Palavra da Manhã",
    date: "2026-12-07",
    title: "Palavra da Manhã — João 3:16",
    verse: "João 3:16",
    verseText:
      "Porque Deus amou tanto o mundo que deu seu Filho único, para que todo o que nele crer não pereça, mas tenha a vida eterna.",
    durationSeconds: 45,
    durationLabel: "45s",
    youtubeId: "7CJDXbANTQQ",
    youtubeUrl: "https://www.youtube.com/shorts/7CJDXbANTQQ",
    youtubePersonalUrl: "https://www.youtube.com/shorts/YE9l9RsK-Us",
    instagramUrl: "https://www.instagram.com/reel/DgpMvlSs2jU/",
    facebookUrl: "https://facebook.com/reel/1162886559577495/",
    localAudioFile:
      "workspace/goals/palavra-da-manh-em-udio/hidden_files/palavra-manha-2026-12-07-narracao.mp3",
  },
  {
    id: "palavra-manha-2026-12-08-mateus-11-28",
    series: "palavra-da-manha",
    seriesLabel: "Palavra da Manhã",
    date: "2026-12-08",
    title: "Palavra da Manhã — Mateus 11:28",
    verse: "Mateus 11:28",
    verseText:
      "Venham a mim todos vocês que estão cansados e sobrecarregados, e eu lhes darei descanso.",
    durationSeconds: 51,
    durationLabel: "51s",
    youtubeId: "5hxfZ_KrbJE",
    youtubeUrl: "https://www.youtube.com/shorts/5hxfZ_KrbJE",
    youtubePersonalUrl: "https://www.youtube.com/shorts/FvgkhxQdo4E",
    instagramUrl: "https://www.instagram.com/reel/Dgr7urpO7Ip/",
    facebookUrl: "https://facebook.com/reel/1734652667999204/",
    localAudioFile:
      "workspace/goals/palavra-da-manh-em-udio/hidden_files/palavra-manha-2026-12-08-narracao.mp3",
  },
  {
    id: "palavra-manha-2026-12-09-romanos-5-8",
    series: "palavra-da-manha",
    seriesLabel: "Palavra da Manhã",
    date: "2026-12-09",
    title: "Palavra da Manhã — Romanos 5:8",
    verse: "Romanos 5:8",
    verseText:
      "Mas Deus nos prova seu grande amor ao enviar Cristo para morrer por nós quando ainda éramos pecadores.",
    durationSeconds: 59,
    durationLabel: "59s",
    // ATENÇÃO: Short do canal Graça falhou em 09/12 (RemoteDisconnected).
    // Conferir no YouTube Studio antes de republicar / preencher youtubeId.
    youtubePersonalUrl: "https://www.youtube.com/shorts/aRwAv6ZL0Zk",
    instagramUrl: "https://www.instagram.com/reel/DguUsycp8nB/",
    facebookUrl: "https://facebook.com/reel/1954799905492952/",
    localAudioFile:
      "workspace/goals/palavra-da-manh-em-udio/hidden_files/palavra-manha-2026-12-09-narracao.mp3",
  },

  // ---- Série Salvação — 13h (até 60s) ----
  {
    id: "serie-salvacao-2026-12-08-ep01-joao-6-44",
    series: "serie-salvacao",
    seriesLabel: "Série Salvação — 13h",
    date: "2026-12-08",
    title: "Episódio 01 — A graça de Deus que busca primeiro",
    verse: "João 6:44",
    durationSeconds: 45,
    durationLabel: "45s",
    youtubeId: "rhWtKh95UWY",
    youtubeUrl: "https://www.youtube.com/shorts/rhWtKh95UWY",
    youtubePersonalUrl: "https://www.youtube.com/shorts/hNjzwRP-uKc",
    instagramUrl: "https://www.instagram.com/reel/Dgsi9iSOrw3/",
    facebookUrl: "https://facebook.com/reel/1152621967614722/",
    localAudioFile:
      "workspace/goals/v-deos-evangel-sticos-di-rios-sobre-a-salva-o-13h/hidden_files/narracao-ep01.mp3",
  },
  {
    id: "serie-salvacao-2026-12-09-ep02-1-joao-4-9-10",
    series: "serie-salvacao",
    seriesLabel: "Série Salvação — 13h",
    date: "2026-12-09",
    title: "Episódio 02 — O amor de Deus por você",
    verse: "1 João 4:9-10",
    durationSeconds: 53,
    durationLabel: "53s",
    youtubeId: "aIIhALz43xw",
    youtubeUrl: "https://www.youtube.com/shorts/aIIhALz43xw",
    youtubePersonalUrl: "https://www.youtube.com/shorts/rlAuJ0o4DG4",
    instagramUrl: "https://www.instagram.com/reel/Dgu-46fvsJe/",
    facebookUrl: "https://facebook.com/reel/1529893065726819/",
    localAudioFile:
      "workspace/goals/v-deos-evangel-sticos-di-rios-sobre-a-salva-o-13h/hidden_files/narracao-ep02.mp3",
  },

  // ---- Vídeo Motivacional e Oração — 15h (30–60s) ----
  {
    id: "video-motivacional-2026-12-07-atos-16-31",
    series: "video-motivacional",
    seriesLabel: "Vídeo Motivacional e Oração",
    date: "2026-12-07",
    title: "Vídeo Motivacional — Atos 16:31",
    verse: "Atos 16:31",
    verseText: "Creia no Senhor Jesus, e você e sua família serão salvos.",
    durationSeconds: 51,
    durationLabel: "51s",
    // Links de publicação de 07 e 08/12 não encontrados no disco — não inventados.
    localAudioFile:
      "workspace/evangelizacao/narracoes/video-motivacional-15h-atos-16-31.mp3",
  },
  {
    id: "video-motivacional-2026-12-08-romanos-8-1",
    series: "video-motivacional",
    seriesLabel: "Vídeo Motivacional e Oração",
    date: "2026-12-08",
    title: "Vídeo Motivacional — Romanos 8:1",
    verse: "Romanos 8:1",
    verseText:
      "Agora, portanto, já não há nenhuma condenação para os que estão em Cristo Jesus.",
    durationSeconds: 49,
    durationLabel: "49s",
    localAudioFile:
      "workspace/evangelizacao/narracoes/video-motivacional-15h-romanos-8-1.mp3",
  },
  {
    id: "video-motivacional-2026-12-09-joao-10-28-29",
    series: "video-motivacional",
    seriesLabel: "Vídeo Motivacional e Oração",
    date: "2026-12-09",
    title: "Vídeo Motivacional — João 10:28-29",
    verse: "João 10:28-29",
    verseText: "Eu lhes dou a vida eterna, e elas nunca morrerão...",
    durationSeconds: 59,
    durationLabel: "59s",
    youtubeId: "BCmVTmYqjIo",
    youtubeUrl: "https://www.youtube.com/shorts/BCmVTmYqjIo",
    youtubePersonalUrl: "https://www.youtube.com/shorts/p-6TrsA4ORM",
    facebookUrl: "https://facebook.com/reel/1177836874591863/",
    localAudioFile:
      "workspace/evangelizacao/narracoes/video-motivacional-15h-joao-10-28-29.mp3",
  },

  // ---- Versículos Narrados — 18h / meia-noite (~30s) ----
  // Atribuição 18h/meia-noite inferida do horário dos arquivos, exceto
  // Romanos 8:38-39, confirmado como meia-noite de 09/12.
  {
    id: "versiculo-2026-12-07-joao-11-25-26",
    series: "versiculos",
    seriesLabel: "Versículos Narrados",
    date: "2026-12-07",
    title: "Versículo — João 11:25-26",
    verse: "João 11:25-26",
    durationSeconds: 27,
    durationLabel: "27s",
    localAudioFile: "workspace/versiculos/narracao-joao-11-25-26.mp3",
  },
  {
    id: "versiculo-2026-12-07-joao-14-6",
    series: "versiculos",
    seriesLabel: "Versículos Narrados",
    date: "2026-12-07",
    title: "Versículo — João 14:6",
    verse: "João 14:6",
    durationSeconds: 33,
    durationLabel: "33s",
    localAudioFile: "workspace/versiculos/narracao-joao-14-6.mp3",
  },
  {
    id: "versiculo-2026-12-08-romanos-15-13",
    series: "versiculos",
    seriesLabel: "Versículos Narrados",
    date: "2026-12-08",
    title: "Versículo — Romanos 15:13",
    verse: "Romanos 15:13",
    durationSeconds: 34,
    durationLabel: "34s",
    localAudioFile: "workspace/versiculos/narracao-romanos-15-13.mp3",
  },
  {
    id: "versiculo-2026-12-08-romanos-6-23",
    series: "versiculos",
    seriesLabel: "Versículos Narrados",
    date: "2026-12-08",
    title: "Versículo — Romanos 6:23",
    verse: "Romanos 6:23",
    durationSeconds: 30,
    durationLabel: "30s",
    localAudioFile: "workspace/versiculos/narracao-romanos-6-23.mp3",
  },
  {
    id: "versiculo-2026-12-09-romanos-8-38-39",
    series: "versiculos",
    seriesLabel: "Versículos Narrados",
    date: "2026-12-09",
    title: "Versículo — Romanos 8:38-39 (meia-noite)",
    verse: "Romanos 8:38-39",
    durationSeconds: 35,
    durationLabel: "35s",
    // Publicação incompleta às 00:24 de 09/12 — só a imagem do IG saiu.
    instagramUrl: "https://www.instagram.com/p/DgtkNUVDrZQ/",
    localAudioFile: "workspace/versiculos/narracao-romanos-8-38-39.mp3",
  },
];

export const PODCAST_SERIES: {
  id: PodcastSeries;
  label: string;
  schedule: string;
  description: string;
}[] = [
  {
    id: "gdm-cast",
    label: "GDM Cast",
    schedule: "Todos os dias, ao meio-dia",
    description:
      "Debate e ensino sobre um livro da Bíblia por dia, em sequência de 66 livros. Teologia reformada, salvação em Jesus e um convite a conhecê-lo.",
  },
  {
    id: "palavra-da-manha",
    label: "Palavra da Manhã",
    schedule: "Todos os dias, às 7h",
    description:
      "Versículo NVT narrado, reflexão e oração, com música do Graça Digital Music ao fundo.",
  },
  {
    id: "serie-salvacao",
    label: "Série Salvação — 13h",
    schedule: "Todos os dias, às 13h",
    description:
      "Vídeos evangelísticos sobre a salvação, com enfoque metodista: graça preveniente, justificação pela fé, novo nascimento e santificação.",
  },
  {
    id: "video-motivacional",
    label: "Vídeo Motivacional e Oração",
    schedule: "Todos os dias, às 15h",
    description:
      "Versículo NVT, mensagem de esperança e oração.",
  },
  {
    id: "versiculos",
    label: "Versículos Narrados",
    schedule: "Todos os dias, às 18h e à meia-noite",
    description: "Versículo NVT narrado, com arte e narração.",
  },
];

export function episodesBySeries(series: PodcastSeries): PodcastEpisode[] {
  return PODCAST_EPISODES.filter((e) => e.series === series).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function latestEpisode(series: PodcastSeries): PodcastEpisode | undefined {
  return episodesBySeries(series)[0];
}
