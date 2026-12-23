"""Exporta/importa o texto dos posts de src/data/blog.ts.
uso: python scripts/conteudo/blog_sync.py export | import
export: escreve scripts/conteudo/blog/<slug>.md (content) e <slug>.excerpt.txt
import: devolve os .md/.excerpt.txt ao blog.ts (escapa crase e ${)."""
import re, sys, os

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(R, "src/data/blog.ts")
D = os.path.join(R, "scripts/conteudo/blog")
BS = chr(92)
BT = chr(96)
s = open(P, encoding="utf-8").read()
pat = re.compile(r'(slug: "([a-z0-9-]+)",[\s\S]*?excerpt:\s*)"((?:[^"\\]|\\.)*)"([\s\S]*?content: `)((?:[^`\\]|\\.)*)`')

if sys.argv[1] == "export":
    os.makedirs(D, exist_ok=True)
    for m in pat.finditer(s):
        c = m.group(5).replace(BS + BT, BT).replace(BS + "${", "${").replace(BS + BS, BS)
        open(f"{D}/{m.group(2)}.md", "w", encoding="utf-8").write(c)
        open(f"{D}/{m.group(2)}.excerpt.txt", "w", encoding="utf-8").write(m.group(3).replace(BS + '"', '"'))
else:
    def rep(m):
        slug = m.group(2)
        c = open(f"{D}/{slug}.md", encoding="utf-8").read().strip() + "\n"
        c = c.replace(BS, BS + BS).replace(BT, BS + BT).replace("${", BS + "${")
        e = open(f"{D}/{slug}.excerpt.txt", encoding="utf-8").read().strip().replace(BS, BS + BS).replace('"', BS + '"').replace("\n", " ")
        return m.group(1) + '"' + e + '"' + m.group(4) + c + BT
    s = pat.sub(rep, s)
    open(P, "w", encoding="utf-8").write(s)
print(len(pat.findall(s)), "posts")
