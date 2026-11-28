# Guess the Ethnicity

A quick browser game. Each round shows one AI-generated person from the front
and the side, with four single-select options. A right answer is a bingo
(+100, plus +25 per streak step, up to +100 extra).

- 12 rounds per game: 2 per region, each from a different group, picked at
  random from 55 people, so no game lists every group.
- Options: the answer, two from the same region and one from elsewhere. About
  half of all options are decoys (`decoys` in `data.js`) that are never an
  answer, and options already shown this game are avoided, so you can't win
  by elimination. Decoys that overlap an answer (Nigerian vs West African,
  Scottish vs British, Manchu vs Jurchen) are left out.
- Results: score, rank, bingo rate, best streak, a six-region radar chart and
  the faces you missed.
- `share.html?s=…` is a one-screen brag card (no scrolling) built from the
  result in the URL, for posting on social media.

All faces are AI-generated portraits, not real people.

## Run

Static site, no build step. Serve the folder with any static server, or
publish with GitHub Pages (Settings > Pages > Deploy from branch > `main` / root).

## Regenerate the faces

`tools/build_rounds.py` rebuilds `faces/` and `data.js`: front views are cut
from the source grids in `~/Documents/unix_workspace/reference-images/` with
OpenCV 4.x face detection, side views from the `face-profile-sheet-*.jpg`
images, in `picks.txt` order.
