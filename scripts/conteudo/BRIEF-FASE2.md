# Brief, fase 2: rewrite Mass HVAC pages until each one is more than 90% unique

Site: https://masshvac.net (Mass HVAC Inc, an HVAC contractor based in Milford, MA, serving 50 MetroWest towns).
Repo: `~/repos/masshvac` (branch `main`). You edit ONLY the JSON files you were assigned. Do not touch any .tsx/.ts file,
do not run npm, do not build, do not commit or push.

## Goal
Each page's visible text must share less than 10% of its 3-word sequences (Jaccard) with EVERY other page of the site.
Measure with:

    cd ~/repos/masshvac && PYTHONIOENCODING=utf-8 python scripts/conteudo/semelhanca.py --only /cities/<slug>/ --top 10

(For service pages: `--only /services/`.) The first column is the worst pair. Keep rewriting until every page you own is
**below 9%** (margin for the live site). Your rewrite must not push another page above 10% either: run the measurer once
more at the end without `--only` and check the top lines.

## Where the text lives
- Town page + its 5 town x service pages: `src/data/local/<slug>.json`. Shape (keep it exactly):
  `quickAnswer` (string), `body` (array of markdown paragraphs), `faq` ([{q,a}]), `services.<service-slug>.{quickAnswer, body, faq}`, `sources` ([{label,url}]).
  Markdown: `## heading`, `### subheading`, `- bullet`, `**bold**`, `[text](/path)`. A table is ONE array element with rows joined by `\n`.
- Service pages: `src/data/local/services/<service-slug>.json` with `{slug, quickAnswer, body[], faq[], sources[]}`.
The page template adds only a short H1, phone buttons, a map heading and (for towns with a real Mass HVAC project) the
project titles. Everything else the reader sees is your JSON.

## Length and quality (order of the owner, 22/12)
- Town x service page: body + FAQ = **450 to 700 words**. Town page: 600 to 900. Service page: 600 to 900.
- Write as a senior HVAC technician explaining that job in that town: equipment and materials, the order of the work,
  what the town's houses (age, type, fuel) mean for this job, what to ask during the estimate, common mistakes.
  Professional, concrete, no filler, no robot phrasing. American English. 2 to 4 FAQs per page, answers 40 to 90 words,
  answer first.
- Each page of a town uses a DIFFERENT angle and a different subset of the town's numbers. Do not reuse sentence frames
  between towns or between the pages of one town. Vary headings: no heading may be a stock phrase used on other towns
  ("Care that follows the fuel", "Cooling by building type", "Air quality by age band", "Gas swap or oil decision",
  "Who in X has the most to compare", "Sizing comes first", "What to have ready", "A calendar that fits New England" are
  all overused now: do not use them or close variants).
- State rules (Mass Save rebate terms, gas permits, rental heat minimums) belong to the service pages. On a town page
  mention a rule in at most ONE short sentence in your own words and link `/services/<service-slug>` for the details.
  Never paste the same rule sentence on several pages.

## Facts: nothing invented
- Town numbers, places and history: ONLY what is already in that town's current JSON (it was checked against the Census
  ACS 2022 tables and the Wikipedia text). Reuse those facts, phrased differently. Do not compute new percentages or
  sums. Keep the `sources` array (add a source only if you actually opened it and used a fact from it).
- Allowed general knowledge, hedged ("often", "usually", "can"): how oil, gas, propane, electric resistance, heat pump,
  boiler, furnace, hydronic, steam, ductwork, ERV/HRV, filters (MERV), humidity, condensate, line sets, refrigerant work;
  older houses leak more air; oversized equipment short-cycles.
- Mass Save 2026 (only these numbers): whole-home air source heat pump rebate $2,650 per ton, up to $8,500 per home;
  partial-home $1,125 per ton up to $8,500 plus $500 weatherization bonus and $500 sizing bonus; equipment installed in 2026,
  application due 2027-02-28; home must be weatherized first (built 2000 or later, OR a Home Energy Assessment recommends
  under $1,000 of weatherization, OR 2013-or-later recommendations completed); installer must be an eligible Mass Save
  heat pump installer; income-qualified households can get more; terms can change, confirm at masssave.com.
  Municipal electric towns: Mass Save heat pump rebates generally apply only to homes heating with gas from a Mass Save
  sponsor; otherwise the municipal utility's own program applies.
- 105 CMR 410.201: in the heating season (roughly mid-September to mid-June) a rental must be at least 68 F from 7 a.m.
  to 11 p.m. and 64 F overnight; the landlord pays for heat unless the lease says otherwise. General info, not legal advice.
- Only licensed plumbers and gas fitters can pull gas permits in Massachusetts; a new gas furnace or boiler normally needs
  a permit and a final inspection; check with the town's building department.
- Company: ONLY these claims: based in Milford, MA; 24/7 emergency calls at (508) 786-8755; free written estimates before
  work starts; services = heating, air conditioning, heat pumps and ductless mini-splits, maintenance and tune-ups, indoor
  air quality; the heating load of the house is assessed before a system is quoted.
  FORBIDDEN: "licensed", "insured", prices or price ranges, savings or efficiency percentages, warranties or guarantees,
  response times, years in business, job or customer counts, brands carried, "best", "#1", "top-rated", stars or ratings,
  testimonials, "Mass Save installer/partner", certifications, "family-owned". Never write "GHL" or "GoHighLevel".
- No em dashes. No hype words (delve, leverage, robust, seamless, comprehensive, nestled, bustling, vibrant, tapestry,
  state-of-the-art, top-notch, cutting-edge, "look no further", "rest assured", "whether you're", "in today's").

## Links
Only internal links of the form `/cities/<slug>`, `/cities/<slug>/<service-slug>` or `/services/<service-slug>` (service
slugs: heating-installation-repair, air-conditioning-installation-repair, heat-pumps-ductless-mini-splits,
hvac-maintenance-tune-ups, indoor-air-quality). One or two per page.

## Before you finish
1. `python -c "import json;json.load(open('<file>',encoding='utf-8'))"` for every file you touched (valid JSON).
2. Measurer: every page you own below 9%; nothing else of the site pushed above 10%.
3. Re-read each page as a demanding editor: any invented fact, promise, unsourced number or forbidden claim = rewrite.
4. Reply with: the pages you rewrote, word count and worst pair of each, and any fact you were unsure about.
