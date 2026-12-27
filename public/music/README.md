# Music Files

Place your `.mp3` or `.flac` files here for the music player.

The playlist in `components/interactive/MusicPlayer.tsx` lists the tracks served from this folder.

> `.mp3` and `.flac` files are excluded from git via `.gitignore`. Tracked tracks are stored as `.mp3.b64` next to the audio files and decoded by `scripts/decode-b64.mjs` before dev/build.
