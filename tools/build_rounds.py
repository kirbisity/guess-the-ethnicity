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
NAMES = {'graeco-roman': 'Graeco-Roman', 'pre-colonial-andean': 'Andean'}
# Hard but fair options: for each answer, groups that look somewhat alike but are different
# populations. No subgroups of the answer, no near-identical neighbours (Iranian/Iraqi,
# Thai/Lao, Ethiopian/Eritrean), and no pair that overlaps itself (Scottish with British).
# Many are not in the picture set at all. Labels that would also be correct for the answer
# (Nigerian for West African, Zulu for Black South African, Manchu or Uyghur for Chinese,
# Aymara for Andean) are left out.
SIMILAR = {
    'british': ['Irish', 'Dutch', 'Danish', 'German', 'Norwegian'],
    'dutch': ['German', 'Danish', 'Belgian', 'Swedish', 'British'],
    'finnish': ['Swedish', 'Estonian', 'Russian', 'Norwegian', 'Polish'],
    'french': ['Italian', 'Spanish', 'Belgian', 'Portuguese', 'German'],
    'german': ['Austrian', 'Dutch', 'Danish', 'Czech', 'Polish'],
    'irish': ['British', 'Icelandic', 'Dutch', 'Norwegian', 'Danish'],
    'russian': ['Polish', 'Finnish', 'Lithuanian', 'German', 'Czech'],
    'spanish': ['Portuguese', 'Italian', 'Greek', 'French', 'Argentinian'],
    'swedish': ['Norwegian', 'Danish', 'Finnish', 'Icelandic', 'Dutch'],
    'swiss': ['Austrian', 'German', 'Italian', 'Slovenian', 'Dutch'],
    'graeco-roman': ['Persian', 'Egyptian', 'Phoenician', 'Celt', 'Etruscan'],
    'afghan': ['Pakistani', 'Iranian', 'Indian', 'Turkish', 'Armenian'],
    'iranian': ['Turkish', 'Armenian', 'Lebanese', 'Afghan', 'Pakistani', 'Georgian'],
    'uzbek': ['Kazakh', 'Kyrgyz', 'Turkmen', 'Uyghur', 'Mongolian'],
    'chinese': ['Korean', 'Japanese', 'Vietnamese', 'Mongolian', 'Filipino'],
    'japanese': ['Korean', 'Chinese', 'Mongolian', 'Vietnamese', 'Thai'],
    'korean': ['Japanese', 'Chinese', 'Mongolian', 'Vietnamese', 'Kazakh'],
    'mongolian': ['Kazakh', 'Tibetan', 'Korean', 'Chinese', 'Kyrgyz', 'Yakut'],
    'jurchen': ['Khitan', 'Mongolian', 'Korean', 'Tibetan', 'Tangut'],
    'filipino': ['Indonesian', 'Malay', 'Thai', 'Vietnamese', 'Burmese'],
    'thai': ['Khmer', 'Burmese', 'Vietnamese', 'Malay', 'Filipino'],
    'black-south-african': ['Kenyan', 'Nigerian', 'Congolese', 'Ugandan', 'Zimbabwean'],
    'ethiopian': ['Somali', 'Sudanese', 'Kenyan', 'Egyptian', 'Yemeni'],
    'west-african': ['Cameroonian', 'Congolese', 'Kenyan', 'Angolan', 'Ugandan'],
    'african-american': ['Jamaican', 'Afro-Brazilian', 'Kenyan', 'Puerto Rican', 'Dominican'],
    'mexican': ['Colombian', 'Peruvian', 'Filipino', 'Spanish', 'Puerto Rican'],
    'puerto-rican': ['Cuban', 'Colombian', 'Brazilian', 'Spanish', 'Mexican'],
    'white-american': ['German', 'Dutch', 'Russian', 'Swedish', 'Irish'],
    'pre-colonial-andean': ['Maya', 'Mapuche', 'Navajo', 'Aztec', 'Guaraní'],
}

def fit(img):
    h, w = img.shape[:2]; s = max(OUT_W / w, OUT_H / h)
    r = cv2.resize(img, (round(w * s), round(h * s)), interpolation=cv2.INTER_LANCZOS4 if s > 1 else cv2.INTER_AREA)
    y0 = (r.shape[0] - OUT_H) // 2; x0 = (r.shape[1] - OUT_W) // 2
    return r[y0:y0 + OUT_H, x0:x0 + OUT_W]

def front(tile):
    k = int(min(tile.shape[:2]) * 0.03); tile = tile[k:-k, k:-k]; h, w = tile.shape[:2]
    found = CASCADE.detectMultiScale(cv2.cvtColor(tile, cv2.COLOR_BGR2GRAY), 1.08, 6, minSize=(w // 5, w // 5))
    if len(found):
        fx, fy, fw, fh = max(found, key=lambda f: f[2] * f[3])
    else:  # no face found: assume a centred face, as the grids are composed that way
        fw = fh = w * 0.45; fx, fy = (w - fw) / 2, h * 0.22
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
                     'region': HISTORICAL.get(name, group), 'similar': SIMILAR[name]})
        tiles = dict(crops(key, cv2.imread(f'{SRC}/{key}.jpg')))
        flagship = {tag: (j, sex) for j, sex in enumerate('mw') for tag in tags if tag[0] == sex}
        # every face in the grid gets a front view; the picked (flagship) faces also get the side view
        for tag, tile in tiles.items():
            sex = tag[0]
            pid = f'{name}-{tag}'
            cv2.imwrite(f'{out}/{pid}-front.jpg', front(tile), [cv2.IMWRITE_JPEG_QUALITY, 84])
            side = tag in flagship and (name, sex) not in BAD_SIDE
            if side:
                cv2.imwrite(f'{out}/{pid}-side.jpg', fit(sides[2 * i + flagship[tag][0]]), [cv2.IMWRITE_JPEG_QUALITY, 84])
            people.append({'id': pid, 'set': name, 'sex': sex, 'side': side})
    # Old filenames (name-m-front.jpg) kept as copies so pages cached before the rename still load.
    for p in people:
        if p['side']:
            for view in ('front', 'side'):
                cv2.imwrite(f"{out}/{p['set']}-{p['sex']}-{view}.jpg", cv2.imread(f"{out}/{p['id']}-{view}.jpg"), [cv2.IMWRITE_JPEG_QUALITY, 90])
    data = {'regions': REGION, 'sets': sets, 'people': people}
    open(os.path.join(ROOT, 'data.js'), 'w').write('window.GAME_DATA = ' + json.dumps(data) + ';\n')
    print(len(sets), 'sets,', len(people), 'people,', len({l for v in SIMILAR.values() for l in v}), 'option labels')
