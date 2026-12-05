# Share pictures for links to the careers site (careers review 7, Sinu 5 Dec 2026).
# One 1200 x 630 card per business, made from its logo in HiFive ID's logo master, and one for the
# group. A link to a job on WhatsApp, LinkedIn or Facebook shows its business's card; the page's own
# title says the job. Run again when a logo changes:  python tools/make-share-cards.py
# Needs Pillow and the Windows fonts Georgia and Segoe UI.
import io, os, urllib.request
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(__file__), '..', 'share')
LOGOS = 'https://hifive-id.sinusuresh.workers.dev/logos/{}/lockup'
# file name -> the logo master's name for the business. functions/jobs/[slug].js holds the same list.
CARDS = {
    'hifive-holdings': 'HiFive Holdings',
    'accuracy-plus': 'Accuracy Plus Medical Laboratory',
    'al-jebal-opticals': 'Al Jebal Opticals - Fujairah',
    'atomic-drugstore': 'Atomic Drugstore',
    'herbal-park': 'Herbal Park Ayurvedic Health Center',
}
FONTS = 'C:/Windows/Fonts/'
W, H = 1200, 630
MAROON = (110, 11, 42)
RED = (180, 18, 58)
INK = (35, 32, 43)
MUTED = (95, 90, 99)

def logo(name):
    req = urllib.request.Request(LOGOS.format(urllib.request.quote(name)), headers={'User-Agent': 'hifive-careers-share-cards'})
    return Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=20).read())).convert('RGBA')

def fit(img, box_w, box_h):
    bbox = img.getbbox()
    if bbox: img = img.crop(bbox)
    k = min(box_w / img.width, box_h / img.height)
    return img.resize((max(1, round(img.width * k)), max(1, round(img.height * k))), Image.LANCZOS)

def card(file, name, group):
    im = Image.new('RGB', (W, H), (250, 246, 242))
    d = ImageDraw.Draw(im)
    # soft colour at the corners, as on the site
    glow = Image.new('L', (W, H), 0); g = ImageDraw.Draw(glow)
    g.ellipse((-260, -300, 520, 360), fill=70); g.ellipse((760, 330, 1500, 980), fill=55)
    from PIL import ImageFilter
    glow = glow.filter(ImageFilter.GaussianBlur(90))
    im.paste(Image.new('RGB', (W, H), (232, 196, 206)), (0, 0), glow)
    d = ImageDraw.Draw(im)
    # the business's logo, large, on a white panel
    d.rounded_rectangle((90, 70, W - 90, 380), radius=36, fill=(255, 255, 255))
    lg = fit(logo(name), 820, 230)
    im.paste(lg, ((W - lg.width) // 2, 70 + (310 - lg.height) // 2), lg)
    # the words
    serif = ImageFont.truetype(FONTS + 'georgiab.ttf', 64)
    sans = ImageFont.truetype(FONTS + 'segoeui.ttf', 30)
    sansb = ImageFont.truetype(FONTS + 'seguisb.ttf', 26)
    title = 'Careers at HiFive Holdings' if group else 'We are hiring'
    tw = d.textlength(title, font=serif)
    d.text(((W - tw) / 2, 412), title, font=serif, fill=INK)
    sub = 'Healthcare and retail jobs across the UAE' if group else 'See the job and apply online'
    sw = d.textlength(sub, font=sans)
    d.text(((W - sw) / 2, 494), sub, font=sans, fill=MUTED)
    # the address, bottom, on the brand colour
    d.rectangle((0, H - 62, W, H), fill=MAROON)
    url = 'careers.hifiveholdings.ae'
    uw = d.textlength(url, font=sansb)
    d.text(((W - uw) / 2, H - 50), url, font=sansb, fill=(255, 255, 255))
    os.makedirs(OUT, exist_ok=True)
    im.save(os.path.join(OUT, file + '.png'), optimize=True)
    print('made', file + '.png')

for f, n in CARDS.items():
    card(f, n, f == 'hifive-holdings')
