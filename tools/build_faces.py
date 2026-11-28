"""Cut every face out of the source grids into faces/, and write data.js for the game."""
import glob, json, os, random, cv2
from crop import SRC, crops

ROOT = os.path.join(os.path.dirname(__file__), '..')
SIZE, SPAN = 400, 1.6
CASCADE = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
REGION = {'europe': 'Europe', 'middle-east-central-asia': 'Middle East & Central Asia', 'east-asia': 'East Asia',
          'southeast-asia': 'Southeast Asia', 'africa': 'Africa', 'americas': 'Americas'}
HISTORICAL = {'graeco-roman': 'europe', 'jurchen': 'east-asia', 'pre-colonial-andean': 'americas'}
NAMES = {'graeco-roman': 'Graeco-Roman', 'pre-colonial-andean': 'Pre-Colonial Andean'}

def square_face(tile):
    k = int(min(tile.shape[:2]) * 0.03); tile = tile[k:-k, k:-k]
    h, w = tile.shape[:2]
    found = CASCADE.detectMultiScale(cv2.cvtColor(tile, cv2.COLOR_BGR2GRAY), 1.08, 6, minSize=(w // 5, w // 5))
    if len(found):
        fx, fy, fw, fh = max(found, key=lambda f: f[2] * f[3]); side = fw * SPAN; cx, cy = fx + fw / 2, fy + fh * 0.52
    else:
        side = w * 0.72; cx, cy = w / 2, h * 0.45
    side = min(side, w, h)
    x0 = int(min(max(cx - side / 2, 0), w - side)); y0 = int(min(max(cy - side / 2, 0), h - side))
    c = tile[y0:y0 + int(side), x0:x0 + int(side)]
    return cv2.resize(c, (SIZE, SIZE), interpolation=cv2.INTER_LANCZOS4 if side < SIZE else cv2.INTER_AREA), bool(len(found))

if __name__ == '__main__':
    out_dir = os.path.join(ROOT, 'faces'); os.makedirs(out_dir, exist_ok=True)
    sets, faces, missed = [], [], 0
    for f in sorted(glob.glob(f'{SRC}/*/*.jpg')):
        group, name = os.path.relpath(f, SRC)[:-4].split('/')
        region = HISTORICAL.get(name, group)
        label = NAMES.get(name, name.replace('-', ' ').title())
        sets.append({'id': name, 'label': label, 'region': region, 'historical': name in HISTORICAL})
        for tag, tile in crops(f'{group}/{name}', cv2.imread(f)):
            img, ok = square_face(tile); missed += not ok
            fid = f'{name}-{tag}'
            cv2.imwrite(f'{out_dir}/{fid}.jpg', img, [cv2.IMWRITE_JPEG_QUALITY, 82])
            faces.append({'id': fid, 'set': name, 'sex': 'man' if tag[0] == 'm' else 'woman'})
    data = {'regions': REGION, 'sets': sets, 'faces': faces}
    open(os.path.join(ROOT, 'data.js'), 'w').write('window.GAME_DATA = ' + json.dumps(data, indent=1) + ';\n')
    print(len(sets), 'sets,', len(faces), 'faces,', missed, 'without a detected face')
