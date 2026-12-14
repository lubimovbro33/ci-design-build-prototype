# plates.py — builds the six pictures of the homepage's Process block (14.12.2026) from the stage pictures of Room To Breathe
# (design/assets/pr) into design/assets/r4/pr-N.webp (+ _m for phones). Run from anywhere: python3 tools/site/plates.py
import os
from PIL import Image, ImageOps, ImageChops
import numpy as np
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'design', 'assets')
SRC=os.path.join(ROOT, 'pr', ''); OUT=os.path.join(ROOT, 'r4', '')
def save(im, name, w, wm, q=80):
    a=im.copy(); a.thumbnail((w, 10000), Image.LANCZOS); a.save(OUT+name+'.webp', quality=q, method=6)
    if wm: b=im.copy(); b.thumbnail((wm, 10000), Image.LANCZOS); b.save(OUT+name+'_m.webp', quality=q-4, method=6)
    print(name, a.size)
# 0 before, 2 render, 3 site, 5 after: the photographs as they are
save(Image.open(SRC+'before.webp').convert('RGB'), 'pr-0', 1200, 760)
save(Image.open(SRC+'render.webp').convert('RGB'), 'pr-2', 1758, 1100)
save(Image.open(SRC+'site.webp').convert('RGB'), 'pr-3', 1100, 760)
save(Image.open(SRC+'after.webp').convert('RGB'), 'pr-5', 1700, 1100)
# 4 palette: the board without the caption strip under it and without the cut mark at the right edge
p=Image.open(SRC+'palette.webp').convert('RGB'); W,H=p.size
save(p.crop((int(W*.065), int(H*.03), int(W*.955), int(H*.855))), 'pr-4', 1500, 1000)
# 1 plan: the drawing alone (no caption), white lines on a dark sheet
pl=Image.open(SRC+'plan.webp').convert('L'); a=np.asarray(pl).astype(np.float32)
ink=(a<235); rows=np.where(ink.sum(1)>3)[0]; cols=np.where(ink.sum(0)>3)[0]
# the caption is the lowest band of ink: cut at the largest empty gap in the rows
gaps=np.diff(rows); gi=int(np.argmax(gaps)); y0,y1=int(rows[0]),int(rows[gi]); x0,x1=int(cols[0]),int(cols[-1])
print('plan box', x0,y0,x1,y1, 'gap', int(gaps[gi]))
d=pl.crop((x0-6,y0-6,x1+6,y1+6)); dw,dh=d.size
# the drawing is long (3.3 : 1): it takes 62 % of the sheet's height, the frame shows the part of it that fits (object-position picks which)
SW,SH=2600,1200; sheet=Image.new("RGB",(SW,SH),(30,41,52))
th=int(SH*.62); tw=int(dw*th/dh); d2=d.resize((tw,th), Image.LANCZOS)
alpha=ImageOps.invert(d2).point(lambda v: min(255,int(v*1.3)))
lines=Image.new('RGB',(tw,th),(236,240,245))
sheet.paste(lines, ((SW-tw)//2,(SH-th)//2), alpha)
save(sheet, 'pr-1', 2600, None, q=84)   # one file for every screen: it is line art, 60 KB
