"""يجمع عناوين الأخبار من خلاصات RSS ويصنفها. لا ينسخ نص الخبر: العنوان والمصدر والرابط فقط."""
import sys, json, re, html, time, urllib.request, email.utils, datetime
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit, urlunsplit

# (المصدر، لغته، الخلاصة، النطاق المسموح للروابط)
FEEDS = [
    ("Cointelegraph", "ar", "https://ar.cointelegraph.com/rss", ("cointelegraph.com.ar", "cointelegraph.com")),
    ("BeInCrypto", "ar", "https://ar.beincrypto.com/feed/", ("beincrypto.com",)),
    ("Cointelegraph", "en", "https://cointelegraph.com/rss", ("cointelegraph.com",)),
    ("CoinDesk", "en", "https://www.coindesk.com/arc/outboundfeeds/rss/?outputType=xml", ("coindesk.com",)),
    ("The Block", "en", "https://www.theblock.co/rss.xml", ("theblock.co",)),
    ("Decrypt", "en", "https://decrypt.co/feed", ("decrypt.co",)),
    ("CryptoSlate", "en", "https://cryptoslate.com/feed/", ("cryptoslate.com",)),
    ("BeInCrypto", "en", "https://beincrypto.com/feed/", ("beincrypto.com",)),
]
CATS = [
    ("hack", r"\bhack|exploit|breach|stolen|\bstole\b|steal|drain|\battack|phish|\bscam|rug pull|vulnerab|malware|launder|ransom|اختراق|اخترق|مخترق|استغلال|سرق|مسروق|ثغر|هجوم|هجمات|احتيال|تصيد|قراصنة|غسل"),
    ("partner", r"partner|teams? up|collaborat|join(s|ed)? forces|\bintegrat|acqui(re|sition)|\bmerger?\b|\btaps\b|شراك|يتعاون|تتعاون|تعاون|استحواذ|تستحوذ|اندماج|تنضم إلى"),
    ("launch", r"\blaunch|\bdebut|unveil|roll(s|ed|ing)? out|introduc|\breleases?\b|goes? live|إطلاق|تطلق|أطلق|يطلق|تدشين|تكشف عن|يكشف عن|تطرح"),
    ("tech", r"upgrade|hard fork|soft fork|mainnet|testnet|developers?\b|\bpatch|zero-knowledge|\bzk|rollup|layer.?2|quantum|smart contract|validator|software|protocol|open.?source|ترقية|تحديث|الشبكة الرئيسية|شبكة تجريبية|مطور|الطبقة الثانية|الكم|عقد ذكي|العقود الذكية|بروتوكول|تقني"),
]
CATS = [(k, re.compile(r, re.I)) for k, r in CATS]
# أخبار السعر والتوقعات ليست مطلوبة في الشريط
PRICE = re.compile(r"price|predict|forecast|analyst|\brall(y|ies)|bull|bear|\bodds|\bETF|liquidat|\bplunge|\bsurge|\bslump|\bslid|سعر|أسعار|توقع|محلل|ارتفاع|انخفاض|تراجع|صعود|هبوط|تصفية|صناديق|رهان|مراهن", re.I)
TAG = re.compile(r"<[^>]+>")


def cat(t):
    k = next((k for k, r in CATS if r.search(t)), None)
    return None if k in ("launch", "tech", "partner") and PRICE.search(t) else k


def read(name, lang, url, hosts):
    q = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; CryptoHassaniyaNews/1.0; +https://crypto.kiffaa.com)", "Accept": "application/rss+xml, application/xml, text/xml, */*"})
    with urllib.request.urlopen(q, timeout=25) as r:
        root = ET.fromstring(r.read(8_000_000))
    for i in root.iter("item"):
        t = re.sub(r"\s+", " ", html.unescape(TAG.sub("", i.findtext("title") or ""))).strip()[:220]
        u = urlsplit((i.findtext("link") or i.findtext("guid") or "").strip())
        h = (u.hostname or "").lower()
        if not t or u.scheme != "https" or not any(h == d or h.endswith("." + d) for d in hosts):
            continue
        try:
            d = int(email.utils.parsedate_to_datetime(i.findtext("pubDate")).timestamp())
        except Exception:
            continue
        yield {"t": t, "u": urlunsplit((u.scheme, u.netloc, u.path, "", "")), "s": name, "l": lang, "d": d}


def main(out):
    now = int(time.time())
    try:
        old = json.load(open(out + "/news.json", encoding="utf8"))["items"]
    except Exception:
        old = []
    items, log = {x["u"]: x for x in old}, []
    for f in FEEDS:
        try:
            got = list(read(*f))
        except Exception as e:
            log.append(f"FAIL {f[0]} {f[1]}: {type(e).__name__} {e}")
            continue
        log.append(f"OK {f[0]} {f[1]}: {len(got)}")
        for x in got:
            items[x["u"]] = x
    keep, seen = [], set()
    for x in sorted(items.values(), key=lambda x: -x["d"]):
        x["c"] = cat(x["t"])
        if not x["c"]:
            log.append(f"skip {x['l']} {x['t']}")
            continue
        k = (x["l"], re.sub(r"\W+", "", x["t"].lower()))
        if k in seen or not now - 7 * 86400 < x["d"] < now + 3600:
            continue
        seen.add(k)
        keep.append(x)
    fin = [x for l in ("ar", "en") for x in [y for y in keep if y["l"] == l][:40]]
    json.dump({"at": now, "items": fin}, open(out + "/news.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    open(out + "/log.txt", "w", encoding="utf8").write(datetime.datetime.now(datetime.timezone.utc).isoformat() + "\n" + "\n".join(log) + "\n")
    print("\n".join(log[:20]), len(fin))


if __name__ == "__main__":
    main(sys.argv[1])
