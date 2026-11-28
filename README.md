# Global Face Blindness Screening (国际脸盲症自测中心)

Repo name: guess-the-ethnicity.

A quick browser game. Each round shows one AI-generated person from the front
and the side, with four single-select options. A right answer is a bingo
(+100, plus +25 per streak step, up to +100 extra).

- 18 rounds per game: 3 per region, picked at random from all 232 faces (8 per
  group). The 55 picked faces show front and side; the rest show the front only.
- Options: the answer plus three lookalikes picked from a hand-built list for
  that group (`SIMILAR` in `tools/build_rounds.py`), e.g. Korean vs Japanese /
  Manchu / Buryat, Thai vs Lao / Khmer / Burmese, Afghan vs Pakistani / Tajik /
  Indian. Most lookalikes are not in the picture set. Labels already shown this
  game are avoided. Labels that would also be correct (Nigerian for West
  African, Manchu for Chinese) are left out.
- A mock medical screening: 12 "patients", diagnoses from Severe Face Blindness
  to Walking Face ID (重度脸盲 … 行走的人脸识别), and Dr. Momo, a glossy soap-bubble
  doctor with a magnifying glass who cheers or droops with every answer.
- A right answer pops a "Hi, I'm …" tag on the face with a name that fits the
  group, picked from three per group and gender (`names.js`, first is the default).
- Sound: a soft fade-in/out "wrong" sting (quieted) and a short "correct"
  jingle in `sounds/`, clipped from screen recordings; the ♪ button mutes them.
- English / Chinese toggle (`i18n.js`), remembered per browser; `?l=zh` forces it.
- Results: rank, score, bingo rate, best streak, six-region radar chart and the
  faces you missed. The end screen offers sharing and a 1080x1350 PNG to save
  or post; it doesn't push a replay.
- `share.html?s=…` is a one-screen brag card (no scrolling) built from the
  result in the URL.

All faces are AI-generated portraits, not real people.

## Run

Static site, no build step. Serve the folder with any static server, or
publish with GitHub Pages (Settings > Pages > Deploy from branch > `main` / root).

## Regenerate the faces

`tools/build_rounds.py` rebuilds `faces/` and `data.js`: front views are cut
from the source grids in `~/Documents/unix_workspace/reference-images/` with
OpenCV 4.x face detection, side views from the `face-profile-sheet-*.jpg`
images, in `picks.txt` order.
