# CI site — wires the links of the homepage and About to the real pages (by the link's own text), and gives their menus the same photographs.
import re
import os
HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.normpath(os.path.join(HERE, '..', '..', 'design')) + '/'
MAP = {'About Us': 'about.html', 'Portfolio': 'portfolio.html', 'Solutions': 'solutions.html', 'Broker Program': 'broker-program.html', 'Partnerships': 'partnerships.html', 'News': 'news.html',
       'Contact': 'contact.html', 'All Solutions': 'solutions.html', 'CI Turnkey': 'ci-turnkey.html', 'CI Core': 'ci-core.html', 'CI Curated': 'ci-curated.html', 'CI Wellness': 'ci-wellness.html',
       'Begin Your Better Life': 'contact.html', 'Build Your Better Life': 'contact.html', 'Discover CI Design + Build': 'about.html', 'Explore CI Turnkey': 'ci-turnkey.html', 'Explore CI Core': 'ci-core.html',
       'Explore CI Curated': 'ci-curated.html', 'Explore CI Wellness': 'ci-wellness.html', 'View the Portfolio': 'portfolio.html', 'View Full Portfolio': 'portfolio.html', 'Start a Conversation': 'contact.html'}
# 18.11.2026 18:40 («міняй на клієнтські»): the two stock pictures (About Us, Partnerships) gave way to the client's own work — the foyer of
# Collectors Home and the stone island of Room To Breathe. The menu shows nothing that CI has not built.
MENU_PH = ['assets/ph/ch/1450-31.webp', 'assets/ph/ch/1450-09a.webp', 'assets/ph/ch/1450-15.webp', 'assets/ph/us/1530-04.webp', 'assets/ph/rtb/1430-04a.webp', 'assets/ph/us/1530-06a.webp']
# 03.12.2026: CI's own profiles, as their current site links them (the same three as SOCIAL in build.py); Pinterest has none yet
SOCIAL = {'Instagram': 'https://www.instagram.com/cidesignbuild', 'LinkedIn': 'https://www.linkedin.com/company/cidesignbuild',
          'Facebook': 'https://www.facebook.com/cidesignbuild'}
def social(h):
    """the menu's and the footer's Instagram, LinkedIn, Facebook open CI's profiles in a new tab"""
    def f(m):
        t = m.group(2).strip()
        if t not in SOCIAL: return m.group(0)
        a = re.sub(r'\s*(href|target|rel)="[^"]*"|\s*data-noop', '', m.group(1))
        return '<a%s href="%s" target="_blank" rel="noopener">%s</a>' % (a, SOCIAL[t], m.group(2))
    return re.sub(r'<a\b([^>]*)>(Instagram|LinkedIn|Facebook)</a>', f, h)
def text(x): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', x)).strip()
def _stamp():
    """the same short number for the state of our css and js that the generated pages carry, so no browser keeps an older copy"""
    import hashlib, glob
    h = hashlib.sha1()
    for f in sorted(glob.glob(D + 'css/*.css') + glob.glob(D + 'js/*.js')): h.update(open(f, 'rb').read())
    return h.hexdigest()[:8]
STAMP = _stamp()
# 15.12.2026: the team as the client gave it in Notion («PHOTO & VIDEO CONTENT» → «Team Headshots & Bios», read 15.12, every row «Approved»):
# twelve people, their titles and their biographies in the client's own words, the portraits from the client's Drive (assets/team/<key>.webp is
# the 3:4 card, <key>-l.webp the whole photograph for the biography). The order is the table's.
TEAM = [
    ('michael', 'Michael Miller', 'Principal', "Michael's mission, for himself and for CI, is singular: to build people a better life. He founded CI Design + Build in 2009 to deliver exactly that, through one fully integrated firm creating turnkey residences from concept to completion. He entered the industry in 1994 after studying electrical application at Universal Technical Institute, and spent a decade mastering mechanical systems and every trade on site. Today he leads CI's focus on wellness and in-home longevity, designing light, air, water and rest into every home. A devoted dog lover, Michael travels the world with his wife and their dog, drawing inspiration from global art, architecture and design."),
    ('kelly', 'Kelly Adamczyk', 'Design Studio Lead', "Kelly leads CI's design team, carrying each residence from concept to completion. She loves learning how clients want to live, then working with the design and build teams to translate those conversations into spaces that are beautiful, considered, and distinctly their own. Outside the studio, her favorite moments are the everyday ones with her husband and two young daughters."),
    ('elena', 'Elena Pellegrino', 'Project Designer + FF&E Lead', "Elena guides CI clients through every layer of design, from space planning and material selections to the furnishings that complete each residence. As FF&E Lead, she oversees furnishings across every CI home, including selections, custom furniture design, procurement and installation. Elena holds a BFA in Interior Design with a certification in Historic Preservation, and has practiced interior design since 2017. Outside the studio, she's traveling the world, cooking for family and friends, or staying active."),
    ('sarah', 'Sarah Brooks', 'Associate Technical Designer', "Sarah turns concept into a buildable plan. She supports CI's design and construction teams with the technical drawings, 3D models and documentation that carry design intent precisely from studio to site. She brings eight years of experience in high-end residential design. Outside the studio, she's traveling with her husband or in a Pilates class."),
    ('greg', 'Greg Horen, AIA', 'Lead Project Manager · Registered Architect', "Greg leads CI's project management team, bridging design and construction from the earliest stages of each residence. A Registered Architect in Illinois and New York with a decade of architectural practice, he also serves as Project Architect. He develops budgets, evaluates constructability, and guides permitting, so each client's vision aligns with their investment. Outside the studio, Greg is an avid golfer with a passion for golf course architecture."),
    ('anthony', 'Anthony Aiello', 'Project Manager', "Anthony guides each CI residence through construction with one focus: a client who is delighted with the result. He keeps every home on schedule and on budget, coordinating the details so the experience stays seamless from start to finish. Outside the studio, Anthony is staying active or exploring Chicago's food scene."),
    ('adam', 'Adam Ury', 'Project Manager', "Adam guides each CI residence through construction, keeping schedule, budget and quality aligned so every client enjoys a seamless experience. He holds a bachelor's and master's in architecture, and spent eight years designing high-end residences before moving into construction management, so he understands design intent from both sides. Outside the studio, Adam is hiking and camping with his family."),
    ('john', 'John McKinley', 'Assistant Project Manager', "John keeps every CI residence moving seamlessly, from preconstruction through turnkey. He oversees day-to-day operations, coordinating the design team, trade partners, schedules, budgets and client communication. In the construction industry since 2018, he brings a broad background spanning luxury residences, multifamily, commercial and institutional work. Outside the studio, John is discovering new music and catching live performances."),
    ('pepe', 'Pepe Telles', 'Project Superintendent', "Pepe is CI's leader in the field, where every residence comes to life. He directs the daily work on site, coordinating trade partners, materials and craftsmanship so every detail comes together precisely as designed. With CI for two decades, he has guided hundreds of homes to completion. A true do-it-all talent, Pepe spends his free time behind the turntables as a DJ."),
    ('veronica', 'Veronica Gawlik', 'Financial Controller & HR', "Veronica keeps every CI residence on sound financial footing. She manages monthly billing and walks clients through each statement, so they always understand exactly what they're investing in. Working alongside the project management team, she reviews reports to keep every home on budget and performing as planned. Outside the studio, she's cooking or training for Hyrox."),
    ('lola', 'Lola Mavlyanova', 'Client Experience & Business Development', "Lola is often a client's first introduction to CI. She guides each new client from the first conversation through discovery, shaping a seamless, concierge-level experience from day one. Working closely alongside founder Michael Miller, she also leads CI's partnerships with brokers and lifestyle partners, and supports marketing across the brand. Outside the studio, she's traveling with the people closest to her or investing in her health and fitness."),
    ('mariia', 'Mariia Opryshko', 'Social Media & Digital Marketing', "Mariia leads CI's social media strategy, content creation, creative direction and digital marketing. With six years of marketing experience, she pairs strategic thinking with creative vision. Outside the studio, she's drawn to fashion, the arts, and where aesthetics meet human psychology."),
]
def esc(t): return t.replace('&', '&amp;').replace("'", '’')
def sq(t):
    """items of a line are set apart by the blue square (.sqr in css/r3.css), never by a dot — the designer, 16.11"""
    ps = [x.strip() for x in t.split(' · ')]
    return t if len(ps) < 2 else '<span class="sqr">%s</span>' % ''.join('<span>%s</span>' % x for x in ps)
def nodots(h, f):
    """index.html and about.html are written by hand: stop if a dot separator stands in their text"""
    for i, t in enumerate(re.split(r'(<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<title>.*?</title>|<[^>]+>)', h, flags=re.S)):
        if i % 2 == 0 and re.search('[\u00b7\u2022\u2219\u22c5]', t): raise SystemExit('%s: a dot between items — set it as a .sqr row: %r' % (f, t.strip()[:80]))
def team(h):
    """07, the people: a grid of portraits (two rows of six; a phone shows the rows one after the other), the name and the title under
    each; a press opens the biography (js/about3.js builds that sheet from what the card carries)"""
    a = h.index('<div class="tg" id="tg">'); b = h.index('\n', a)
    def card(k, nm, tt, bio):
        return ('<button class="tg-c" type="button" data-cursor="Bio" data-l="assets/team/%s-l.webp"><span class="tg-ph"><img src="assets/team/%s.webp" alt="%s" width="720" height="960" loading="lazy" decoding="async"></span>'
                '<b class="tg-n">%s</b><span class="tg-r lab3">%s</span><span class="tg-bio" hidden>%s</span></button>') % (k, k, esc(nm), esc(nm), sq(esc(tt)), esc(bio))
    cs = [card(*t) for t in TEAM]; half = (len(cs) + 1) // 2
    new = '<div class="tg" id="tg"><div class="tg-p">%s</div><div class="tg-p">%s</div></div>' % (''.join(cs[:half]), ''.join(cs[half:]))
    return (h[:a] + new + h[b:], 1) if h[a:b] != new else (h, 0)
def wire(f, extra):
    h = open(D + f).read(); n = [0]; m_ = dict(MAP); m_.update(extra)
    def fix(m):
        t = text(m.group(2)); to = m_.get(t)
        if to is None: return m.group(0)
        a = re.sub(r'href="[^"]*"', 'href="%s"' % to, m.group(1), count=1)
        if a != m.group(1): n[0] += 1
        return '<a' + a + '>' + m.group(2) + '</a>'
    h = re.sub(r'<a\b([^>]*)>(.*?)</a>', fix, h, flags=re.S)
    # the header's Solutions is a link now
    h2 = h.replace('<button type="button"><span class="t">Solutions</span></button>', '<a href="solutions.html"><span class="t">Solutions</span></a>')
    if h2 != h: n[0] += 1; h = h2
    # the menu's photographs
    a = h.index('<div class="mn-ph"'); b = h.index('</div>', a)
    imgs = ''.join('<img%s data-src="%s" alt="">' % (' class="on"' if i == 0 else '', s) for i, s in enumerate(MENU_PH))
    blk = h[a:b]; new = blk[:blk.index('>') + 1] + '\n    ' + imgs + '\n  '
    if new != blk: n[0] += 1; h = h[:a] + new + h[b:]
    if 'css/form.css' not in h: h = h.replace('<link rel="stylesheet" href="css/r3.css">', '<link rel="stylesheet" href="css/r3.css">\n<link rel="stylesheet" href="css/form.css">', 1); n[0] += 1
    if 'js/form.js' not in h: h = h.replace('</body>', '<script src="js/form.js"></script>\n</body>', 1); n[0] += 1
    if f == 'about.html': h, k = team(h); n[0] += k
    h2 = social(h)
    if h2 != h: n[0] += 1; h = h2
    nodots(h, f)
    h = re.sub(r'((?:href|src)="(?:css|js)/[^"?]+)(\?v=[a-f0-9]+)?"', lambda m: m.group(1) + '?v=' + STAMP + '"', h)   # the same version on our own files as the generated pages carry
    open(D + f, 'w').write(h); print(f, 'changed', n[0])
import sys
ONLY = sys.argv[1:]   # python3 tools/site/wire.py about.html — one page only (the other is left as it stands)
if not ONLY or 'index.html' in ONLY: wire('index.html', {})
if not ONLY or 'about.html' in ONLY: wire('about.html', {'FAQ': 'faq.html'})
