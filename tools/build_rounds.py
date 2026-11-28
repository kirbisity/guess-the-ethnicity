"""Build faces/ (front + side view per picked person) and data.js for the game.

Front views come from the source grids (face-detected crop); side views are cut
from the face-profile-sheet images, whose slot order matches picks.txt.
"""
import glob, json, os, cv2, numpy as np
from crop import SRC, crops

ROOT = os.path.join(os.path.dirname(__file__), '..')
SHEETS = os.path.expanduser('~/Documents/unix_workspace/reference-images/portraits/master-sheets')
OUT_W, OUT_H = 480, 430
CASCADE = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
# side-view slots that came out as the wrong person; those people are left out
BAD_SIDE = {('french', 'm'), ('black-south-african', 'w'), ('mexican', 'm')}
REGION = {'europe': 'Europe', 'middle-east-central-asia': 'Middle East & Central Asia', 'east-asia': 'East Asia',
          'southeast-asia': 'Southeast Asia', 'africa': 'Africa', 'americas': 'Americas'}
HISTORICAL = {'graeco-roman': 'europe', 'jurchen': 'east-asia', 'pre-colonial-andean': 'americas'}
NAMES = {'graeco-roman': 'Graeco-Roman', 'pre-colonial-andean': 'Pre-Colonial Andean'}
# Decoy labels never shown as answers. Labels that overlap an answer (Nigerian vs West African,
# Scottish vs British, Manchu vs Jurchen, Quechua vs Andean, Zulu vs Black South African) are left out.
DECOYS = {
    'europe': ['Italian', 'Polish', 'Greek', 'Portuguese', 'Ukrainian', 'Norwegian', 'Danish', 'Hungarian', 'Czech', 'Romanian', 'Serbian'],
    'middle-east-central-asia': ['Turkish', 'Lebanese', 'Armenian', 'Georgian', 'Kazakh', 'Tajik', 'Kurdish', 'Pakistani', 'Egyptian', 'Moroccan', 'Azerbaijani'],
    'east-asia': ['Tibetan', 'Taiwanese', 'Buryat', 'Okinawan', 'Nepali'],
    'southeast-asia': ['Vietnamese', 'Indonesian', 'Malay', 'Burmese', 'Cambodian', 'Lao', 'Indian', 'Sri Lankan', 'Bangladeshi'],
    'africa': ['Kenyan', 'Somali', 'Sudanese', 'Eritrean', 'Congolese', 'Ugandan', 'Tanzanian'],
    'americas': ['Brazilian', 'Colombian', 'Cuban', 'Dominican', 'Haitian', 'Jamaican', 'Guatemalan', 'Chilean'],
}
AVOID = {'graeco-roman': ['Greek', 'Italian'], 'pre-colonial-andean': ['Peruvian', 'Chilean'], 'jurchen': ['Buryat']}

def fit(img):
    h, w = img.shape[:2]; s = max(OUT_W / w, OUT_H / h)
    r = cv2.resize(img, (round(w * s), round(h * s)), interpolation=cv2.INTER_LANCZOS4 if s > 1 else cv2.INTER_AREA)
    y0 = (r.shape[0] - OUT_H) // 2; x0 = (r.shape[1] - OUT_W) // 2
    return r[y0:y0 + OUT_H, x0:x0 + OUT_W]

def front(tile):
    k = int(min(tile.shape[:2]) * 0.03); tile = tile[k:-k, k:-k]; h, w = tile.shape[:2]
    found = CASCADE.detectMultiScale(cv2.cvtColor(tile, cv2.COLOR_BGR2GRAY), 1.08, 6, minSize=(w // 5, w // 5))
    fx, fy, fw, fh = max(found, key=lambda f: f[2] * f[3])
    cw = min(fw * 1.6, w); ch = cw * OUT_H / OUT_W
    if ch > h: ch = h; cw = ch * OUT_W / OUT_H
    cx, cy = fx + fw / 2, fy + fh * 0.52
    x0 = int(min(max(cx - cw / 2, 0), w - cw)); y0 = int(min(max(cy - ch / 2, 0), h - ch))
    return fit(tile[y0:y0 + int(ch), x0:x0 + int(cw)])

def runs(v, minlen):
    out, s = [], None
    for i, x in enumerate(list(v) + [False]):
        if x and s is None: s = i
        if not x and s is not None:
            if i - s >= minlen: out.append((s, i))
            s = None
    return out

def side_cells(path):
    im = cv2.imread(path); diff = np.abs(im.astype(int) - im[5, 5].astype(int)).sum(2) > 40
    cells = []
    for a, b in runs(diff.mean(1) > 0.3, 100):
        b = a + min(b - a, 437)
        cols = runs(diff[a:b].mean(0) > 0.5, 50)
        cells += [im[a + 4:b - 4, x0 + 4:x1 - 4] for x0, x1 in cols]
    return cells

if __name__ == '__main__':
    picks = [l.split(':') for l in open(f'{SHEETS}/picks.txt').read().splitlines()[1:]]
    sides = sum((side_cells(f'{SHEETS}/face-profile-sheet-{n}.jpg') for n in range(1, 5)), [])
    assert len(sides) == 2 * len(picks), (len(sides), len(picks))
    out = os.path.join(ROOT, 'faces'); os.makedirs(out, exist_ok=True)
    for f in glob.glob(f'{out}/*.jpg'): os.remove(f)
    sets, people = [], []
    for i, (key, tags) in enumerate(picks):
        group, name = key.split('/'); tags = tags.split()
        sets.append({'id': name, 'label': NAMES.get(name, name.replace('-', ' ').title()),
                     'region': HISTORICAL.get(name, group), 'avoid': AVOID.get(name, [])})
        tiles = dict(crops(key, cv2.imread(f'{SRC}/{key}.jpg')))
        for j, sex in enumerate('mw'):
            if (name, sex) in BAD_SIDE: continue
            tag = next(t for t in tags if t[0] == sex)
            pid = f'{name}-{sex}'
            cv2.imwrite(f'{out}/{pid}-front.jpg', front(tiles[tag]), [cv2.IMWRITE_JPEG_QUALITY, 84])
            cv2.imwrite(f'{out}/{pid}-side.jpg', fit(sides[2 * i + j]), [cv2.IMWRITE_JPEG_QUALITY, 84])
            people.append({'id': pid, 'set': name})
    data = {'regions': REGION, 'sets': sets, 'decoys': DECOYS, 'people': people}
    open(os.path.join(ROOT, 'data.js'), 'w').write('window.GAME_DATA = ' + json.dumps(data) + ';\n')
    print(len(sets), 'sets,', len(people), 'people,', sum(map(len, DECOYS.values())), 'decoys')
