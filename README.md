# Guess the Ethnicity

A quick browser game: a face appears, you pick which of four groups it was
generated as. A right answer is a bingo (+100, plus +25 per streak step).
After 18 rounds (3 per region) you get your score, bingo rate, best streak and
a six-region radar chart of what you read best, plus the faces you missed.

All 232 faces are AI-generated portraits, not real people.

## Run

Static site, no build step. Open `index.html` through any static server, or
publish with GitHub Pages (Settings > Pages > Deploy from branch > `main` / root).

## Regenerate the faces

`tools/build_faces.py` cuts every face out of the source grids in
`~/Documents/unix_workspace/reference-images/portraits/ai-nationality-composites`
(OpenCV 4.x face detection) and rewrites `faces/` and `data.js`.
