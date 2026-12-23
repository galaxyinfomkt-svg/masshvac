"""Medidor local da Mass HVAC: pior par (3-gramas de palavras, Jaccard) de cada pagina contra TODAS as do site.
Mesma conta de ~/repos/_indexacao/ferramentas/rastreia.py, sobre o texto que o molde novo mostra no <main>.
uso: python scripts/conteudo/semelhanca.py [--crawl rastreio.json] [--only url-parte,...] [--top 20] [--json saida.json]
- cidade e cidade x servico: montadas de src/data/local/<cidade>.json
- servico: de src/data/local/services/<slug>.json (se existir)
- demais paginas: texto do rastreio do site no ar."""
import sys, os, re, json, glob, collections

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = "https://masshvac.net"
a = sys.argv[1:]
crawl = a[a.index("--crawl") + 1] if "--crawl" in a else os.path.expanduser("~/repos/_indexacao/medidas/fase2-0-masshvac.json")
only = a[a.index("--only") + 1].split(",") if "--only" in a else None
top = int(a[a.index("--top") + 1]) if "--top" in a else 15
outj = a[a.index("--json") + 1] if "--json" in a else None

LABEL = {"heating-installation-repair": ("Furnace & Heating Repair", "Heating"),
         "air-conditioning-installation-repair": ("AC Repair & Installation", "Cooling"),
         "heat-pumps-ductless-mini-splits": ("Heat Pumps & Mini-Splits", "Heat Pumps"),
         "hvac-maintenance-tune-ups": ("HVAC Tune-Ups", "Maintenance"),
         "indoor-air-quality": ("Indoor Air Quality", "Air Quality")}
CITIES = dict(re.findall(r'slug:\s*"([a-z-]+)",\s*\n\s*name:\s*"([^"]+)"', open(os.path.join(R, "src/data/cities.ts"), encoding="utf-8").read()))
PROJ = re.findall(r'title:\s*"([^"]+)"[\s\S]*?city:\s*"([^"]+)"', open(os.path.join(R, "src/data/projects.ts"), encoding="utf-8").read())


def md(t):
    t = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", t)
    t = re.sub(r"^#+\s*|^\s*[-*]\s+", "", t, flags=re.M)
    t = t.replace("**", "").replace("|", " ")
    t = re.sub(r"^\s*-{3,}.*$", "", t, flags=re.M)
    return t


def proj(name):
    p = [t for t, c in PROJ if c.startswith(name + ",")]
    return ([f"Our work in {name}"] + p + ["View All Projects"]) if p else []


HERO = "Based in Milford, MA 24/7 Emergency Free Written Estimates (508) 786-8755 Free Estimate"
END = "No Heat? No AC? We're On It. Call Now: (508) 786-8755 Request a Callback"


def city_text(slug, d):
    n = CITIES.get(slug, slug.title())
    out = [f"{n} , Massachusetts HVAC Services in {n} , MA Quick Answer", d["quickAnswer"], "Free written estimates: call (508) 786-8755 .", HERO,
           f"Same-day reply on weekdays Free HVAC Quote in {n} Our Services in {n} , MA Click any service for details specific to {n} ."]
    out += [md(x) for x in d["body"]] + proj(n) + [END, f"Service Areas Near {n} We also serve these nearby MetroWest towns."]
    out.append(f"Questions from {n} homeowners")
    for f in d["faq"]: out += [f["q"], md(f["a"])]
    out.append("Find Us on the Map")
    return " ".join(out)


def cxs_text(slug, s, d):
    n = CITIES.get(slug, slug.title()); lab, short = LABEL[s]
    out = [f"Service Areas {n} , MA {short} {lab} in {n} , MA", d["quickAnswer"], HERO, f"Same-day reply on weekdays Free HVAC Quote in {n}"]
    out += [md(x) for x in d["body"]] + proj(n) + [END, f"{n} {short} questions"]
    for f in d["faq"]: out += [f["q"], md(f["a"])]
    out.append("Find Us on the Map")
    return " ".join(out)


def svc_text(s, d, old):
    # hero/H1 e trechos fixos do layout vem do rastreio antigo ate "Why Homeowners"; o resto e o JSON
    name = old.split(" Why Homeowners")[0] if old else ""
    name = re.sub(r"^(.*?)\s+Home / Services / ", "", name)
    out = [d["quickAnswer"]] + [md(x) for x in d["body"]]
    out.append("Sources: " + "; ".join(x["label"] for x in d["sources"]))
    lab = LABEL[s][1]
    out.append(f"{lab} Available In Your City We serve Milford and 49 nearby MetroWest towns. Find {lab.lower()} service near you.")
    out.append(f"{lab} FAQ")
    for f in d["faq"]: out += [f["q"], md(f["a"])]
    out.append(f"{lab} Resources Find Us on the Map")
    return " ".join(out)


def sh(t):
    w = re.findall(r"[a-z0-9]+(?:'[a-z]+)?", t.lower())
    return {" ".join(w[i:i + 3]) for i in range(len(w) - 2)}


def load():
    c = json.load(open(crawl, encoding="utf-8"))
    pages = {}
    for u, p in c["pages"].items():
        if not p.get("in_sitemap") or p.get("status") != 200 or "text" not in p: continue
        rb = ((p.get("robots") or "") + (p.get("xrobots") or "")).lower()
        can = (p.get("canonical") or "").rstrip("/")
        if "noindex" in rb or (can and can != u.rstrip("/")): continue
        pages[u] = p["text"]
    for f in glob.glob(os.path.join(R, "src/data/local/*.json")):
        slug = os.path.basename(f)[:-5]
        d = json.load(open(f, encoding="utf-8"))
        pages[f"{BASE}/cities/{slug}"] = city_text(slug, d)
        for s, sd in d["services"].items():
            pages[f"{BASE}/cities/{slug}/{s}"] = cxs_text(slug, s, sd)
    for f in glob.glob(os.path.join(R, "src/data/local/services/*.json")):
        s = os.path.basename(f)[:-5]
        u = f"{BASE}/services/{s}"
        pages[u] = svc_text(s, json.load(open(f, encoding="utf-8")), pages.get(u, ""))
    blog(pages)
    return pages


def blog(pages):
    """posts: texto do rastreio com o corpo trocado pelo scripts/conteudo/blog/<slug>.md e "More Articles" so com titulos;
    /blog: resumos antigos trocados pelos .excerpt.txt."""
    D = os.path.join(R, "scripts/conteudo/blog")
    src = open(os.path.join(R, "src/data/blog.ts"), encoding="utf-8").read()
    posts = re.findall(r'slug: "([a-z0-9-]+)",\s*title: "((?:[^"\\]|\\.)*)",\s*excerpt:\s*"((?:[^"\\]|\\.)*)"', src)
    if not posts or not os.path.isdir(D): return
    order = [x[0] for x in posts]; title = {x[0]: x[1] for x in posts}
    for i, (slug, t, ex) in enumerate(posts):
        u = f"{BASE}/blog/{slug}"; old = pages.get(u)
        f = os.path.join(D, slug + ".md")
        if not old or not os.path.exists(f): continue
        m = re.search(r"(.*?\d{4}) (.*?)(Have a question about your system\?.*?More Articles)", old, re.S)
        if not m: continue
        rel = [title[order[(i + k) % len(order)]] for k in (1, 2, 3)]
        pages[u] = m.group(1) + " " + md(open(f, encoding="utf-8").read()) + " " + m.group(3) + " " + " ".join(rel)
    u = f"{BASE}/blog"
    if u in pages:
        t = pages[u]
        for slug, _, ex in posts:
            f = os.path.join(D, slug + ".excerpt.txt")
            if os.path.exists(f):
                t = t.replace(ex.replace('\\"', '"'), open(f, encoding="utf-8").read().strip())
        pages[u] = t


def worst(pages):
    shs = {u: sh(t) for u, t in pages.items()}
    inv = collections.defaultdict(list)
    for u, s in shs.items():
        for g in s: inv[g].append(u)
    res = {}
    for u, s in shs.items():
        cnt = collections.Counter()
        for g in s:
            for v in inv[g]:
                if v != u: cnt[v] += 1
        best = (0.0, None)
        for v, k in cnt.items():
            j = k / (len(s) + len(shs[v]) - k)
            if j > best[0]: best = (j, v)
        res[u] = (best[0], best[1], len(re.findall(r"[a-z0-9]+", pages[u].lower())))
    return res


if __name__ == "__main__":
    pages = load()
    res = worst(pages)
    ok = sum(1 for v in res.values() if v[0] < 0.10)
    print(f"paginas: {len(res)}  passam (<10%): {ok} ({100*ok/len(res):.0f}%)")
    sel = [(u, v) for u, v in res.items() if not only or any(o in u for o in only)]
    sel.sort(key=lambda x: -x[1][0])
    for u, v in sel[:top]:
        print(f"{v[0]*100:5.1f}%  {v[2]:4d}w  {u.replace(BASE,'')}  x  {(v[1] or '').replace(BASE,'')}")
    if outj:
        json.dump({u: [round(v[0], 4), v[1], v[2]] for u, v in res.items()}, open(outj, "w"), indent=0)
