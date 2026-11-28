import cv2, glob, os, sys, json
SRC = os.path.expanduser('~/Documents/unix_workspace/reference-images/portraits/ai-nationality-composites')
OUT = os.path.join(os.path.dirname(__file__), 'thumbs')
TOP = (0.012, 0.462)
BOT = (0.556, 0.988)
OVERRIDE = {'middle-east-central-asia/uzbek': ((0.012, 0.475), (0.567, 0.985))}

def crops(key, im):
    h, w = im.shape[:2]
    top, bot = OVERRIDE.get(key, (TOP, BOT))
    out = []
    for sex, (a, b) in (('m', top), ('w', bot)):
        for i in range(4):
            x0, x1 = int(w * i / 4), int(w * (i + 1) / 4)
            out.append((f'{sex}{i+1}', im[int(h*a):int(h*b), x0:x1]))
    return out

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in sorted(glob.glob(f'{SRC}/*/*.jpg')):
        key = os.path.relpath(f, SRC)[:-4]
        for tag, c in crops(key, cv2.imread(f)):
            t = cv2.resize(c, (240, int(240 * c.shape[0] / c.shape[1])), interpolation=cv2.INTER_AREA)
            cv2.imwrite(f'{OUT}/{key.replace("/", "__")}__{tag}.jpg', t, [cv2.IMWRITE_JPEG_QUALITY, 80])
