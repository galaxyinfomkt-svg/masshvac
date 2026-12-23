export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  /** Last substantive content update (ISO date). Drives dateModified and the sitemap. */
  updated?: string;
  author: string;
  tags: string[];
  image: string;
  metaTitle: string;
  metaDescription: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "signs-your-furnace-needs-replacement-massachusetts",
    title: "7 Signs Your Furnace Needs Replacement in Massachusetts",
    excerpt:
      "From a cracked heat exchanger to a limit switch that keeps tripping, these seven clues help you judge whether an aging furnace still merits repair or should be replaced.",
    date: "2025-11-15",
    updated: "2026-10-16",
    author: "Mass HVAC Team",
    tags: ["Heating", "Furnace", "Tips"],
    image: "https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/6998853108245e718a03d08d.jpg",
    metaTitle: "7 Signs Your Furnace Needs Replacement in MA | Mass HVAC",
    metaDescription:
      "Is your furnace on its last legs? Learn the 7 warning signs Massachusetts homeowners should watch for — and when it's time to replace your heating system.",
    content: `Most furnaces do not fail in one dramatic moment. They wear down over several winters, and the clues show up as repeat service calls, odd smells, and rooms that lag behind the thermostat. Below are the seven signs a technician weighs when deciding whether a furnace still deserves repairs or has reached the end of its useful life.

## 1. The heat exchanger is cracked or rusting through

The heat exchanger is the metal wall that keeps combustion gases separate from the air your blower pushes through the house. Years of heating and cooling cycles flex that metal, and over time it can split at seams and bends. A crack is the single most common reason a technician recommends replacement, because it can let flue gases, including carbon monoxide, mix with household air.

You will not usually see this yourself. A technician looks with a camera or mirror, watches the flame when the blower starts (a flame that jumps or wavers at that moment is a warning), and may measure CO in the supply air. If a heat exchanger is confirmed cracked, the safe answer is to shut the furnace down, not to patch it.

## 2. The same parts keep failing

One bad igniter in a decade is routine. A pattern is different: the inducer motor replaced, then the control board, then a pressure switch, then the flame sensor cleaned for the third time in a season. When the repair history reads like a parts catalog, ask your technician to look at the whole picture instead of the next single part.

## 3. Short cycling or a tripping limit switch

A furnace that lights, runs a few minutes, shuts off, and repeats is often overheating. The high limit switch opens when the air around the heat exchanger gets too hot, usually because airflow is choked. Sometimes the cause is cheap: a clogged filter, closed registers, a weak blower capacitor. Sometimes it is structural: ducts too small for the equipment, or a furnace that was oversized from day one. Years of overheating also stress the heat exchanger.

## 4. The house never catches up on cold nights

If the furnace runs nonstop during a January cold snap and the far bedrooms still sit several degrees below the setting, something is short. It may be the furnace losing output as burners and blower wear, or it may be the house: older New England homes often have little wall insulation and leaky windows, and additions are frequently tacked onto ductwork that was never sized for them. Measuring static pressure and temperature rise across the furnace helps separate an equipment problem from a duct or envelope problem.

## 5. Flame color, soot, or a CO alarm

A healthy gas flame is mostly blue and steady. Yellow, lazy, or lifting flames, soot around the burner opening, scorch marks on the cabinet near the burners, or rust flakes collecting below them all point to poor combustion or venting trouble. A combustion analysis reads oxygen, CO, and flue temperature to show what is really happening. If a carbon monoxide alarm goes off, leave the house and call for help from outside. A CO alarm on every level of the home, including the basement, is a general safety recommendation for any house with fuel-burning equipment.

## 6. Age, and parts that are getting hard to find

Age alone does not condemn a furnace, but it changes the math. On an older unit, replacement parts can take longer to source, and spending on a blower motor or control board buys less time than it would on a newer one. It also matters what the furnace replaced: many homes here were converted from oil to gas, and some still run a standard-efficiency unit venting into an old masonry chimney. A chimney liner or venting changes may come up as part of the decision.

## 7. New noises from the blower or inducer

Squealing usually means a worn belt or dry bearings on older blowers. A rattle at startup can be the inducer wheel or a loose panel. A loud boom when the burners light is delayed ignition, where gas builds up before it catches; that one needs prompt attention. On their own, noises are often fixable.

## What you can check and what needs a technician

You can safely do the following:

- Check and change the filter, and note how fast it loads up
- Look through the sight glass or burner window at flame color
- Listen for changes in startup and shutdown sounds
- Write down the dates and causes of every repair
- Test your CO alarms and replace them on the maker's schedule

Leave the burner adjustment, gas pressure, combustion readings, and heat exchanger inspection to a technician with the right instruments.

## If replacement is the answer

A new gas furnace in Massachusetts normally needs a permit and a final inspection, and only a plumber or gas fitter holding a state license can pull a gas permit. A high-efficiency condensing furnace also needs a condensate drain and usually PVC venting through a wall, and in a cold basement or garage that drain line has to be protected from freezing. Before any quote, the heating load of the house should be worked out so the new unit is sized to the home, not copied from the old nameplate. You can read how we handle that on our [heating installation and repair page](/services/heating-installation-repair); the [heat pump and ductless page](/services/heat-pumps-ductless-mini-splits) covers the other path.

For a free written estimate on a repair or a replacement, call (508) 786-8755.
`,
  },
  {
    slug: "how-often-should-you-service-your-ac",
    title: "How Often Should You Service Your AC? A Complete Guide",
    excerpt:
      "A yearly spring visit suits most central air systems, while heat pumps often get two. Here is what a technician tests and which simple checks fall to the homeowner.",
    date: "2025-09-20",
    updated: "2026-10-16",
    author: "Mass HVAC Team",
    tags: ["Air Conditioning", "Maintenance", "Tips"],
    image: "https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/69988531df9bdffb5f5e9f09.jpeg",
    metaTitle: "How Often Should You Service Your AC? | Mass HVAC Guide",
    metaDescription:
      "Learn how often to service your air conditioner for peak performance. Expert maintenance tips from Mass HVAC, serving Massachusetts homeowners.",
    content: `For a central air conditioner that only runs in summer, one professional service a year is the usual recommendation, scheduled in spring before the first hot week. Equipment that also heats, like a heat pump or a ductless mini-split, works through two seasons, so many technicians suggest a visit in spring and another in fall. Filters are a separate clock: they need attention far more often than the yearly visit, and how often depends on your house.

## Why spring is the right time

In Massachusetts the cooling season is short and starts suddenly. A system that sat idle since September often comes back with a problem that only shows under load: a failed start capacitor, a nest in the condenser, or a drain line full of algae from last year. Finding that in April or May means a calm appointment. Finding it during the first heat wave means waiting with everyone else whose system quit the same afternoon.

## What a technician does on a cooling visit

A good AC service is a set of measurements, not a quick look. Expect most of these:

- **Outdoor coil cleaning.** The condenser fins collect grass clippings, dryer lint, and cottonwood fluff, which is often heavy here in early summer. The coil is rinsed from the inside out so debris is pushed away from the fins rather than packed deeper.
- **Indoor coil check.** The evaporator coil sits above the furnace or inside the air handler. A dirty coil, or one that has been running without a filter, may need cleaning in place.
- **Electrical tests.** The capacitor is measured against its rated value, the contactor is checked for pitted contacts, and wiring connections are tightened. A weak capacitor is one of the most common reasons an outdoor unit hums but will not start.
- **Refrigerant charge.** The charge is checked with superheat or subcooling readings, compared against the manufacturer's chart. Federal rules require refrigerant handling to be done by a technician holding EPA Section 608 certification. If the charge is low, there is a leak somewhere; adding refrigerant without finding it only postpones the problem.
- **Airflow.** Temperature drop across the coil and static pressure in the ducts show whether the blower is moving enough air.
- **Condensate path.** The pan, trap, and drain line are flushed, and any float safety switch is tested.

## The attic air handler problem

Many Capes and colonials in this area had central air added after they were built, with the air handler squeezed into the attic. When that condensate line clogs, water fills the pan, and if the backup pan or float switch is missing or failed, it ends up in the ceiling below. On attic systems, the drain check is often the most valuable part of the visit. Ask your technician to show you where the float switch is and to confirm it actually cuts the system off when it trips.

## What you can do between visits

The homeowner side is simple but it matters:

- Check the filter monthly during the cooling season and replace it when it looks gray or loaded. Homes with pets, renovations, or a house near a dirt road may need it sooner.
- Keep plants, fencing, and stored items back from the outdoor unit so it can pull air freely.
- Hose off loose debris from the outside of the condenser with gentle water pressure, power off first, and never bend the fins.
- On ductless units, rinse the washable indoor filters every few weeks when the system runs daily.
- Pour a little water into the condensate drain access, if there is one, to confirm it flows.

## Signs you should call before the next scheduled visit

Some problems should not wait for the yearly appointment:

- Ice on the copper line at the outdoor unit or on the indoor coil
- Water around the furnace, air handler, or on a ceiling below an attic unit
- The outdoor fan running while the compressor stays silent, or the reverse
- A breaker that trips when the system starts
- Air from the vents that feels barely cooler than the room

If you see ice, turn the system to off and run the fan only. Running a frozen coil can damage the compressor.

## Does a new system need less attention?

A new air conditioner still needs its first-year check. That is when a technician can confirm the charge settled correctly after installation and that the drain was pitched properly. Older systems, on the other hand, are where a yearly visit catches the capacitor or contactor before it strands you on a hot night.

## Winter care for the outdoor unit

A central AC condenser does not need much in winter. If you cover it, use something that protects only the top from falling ice and leaves the sides open, since a full wrap can trap moisture and invite rodents. Heat pump outdoor units must never be covered, because they run all winter.

To set up a seasonal visit, see our [maintenance and tune-up service](/services/hvac-maintenance-tune-ups), or if the system already has a problem, our [air conditioning repair page](/services/air-conditioning-installation-repair).

Call (508) 786-8755 to book a visit or ask for a free written estimate.
`,
  },
  {
    slug: "heat-pump-vs-traditional-ac-new-england",
    title: "Heat Pump vs. Traditional AC: Which Is Best for New England?",
    excerpt:
      "A heat pump and a central air conditioner cool a house the same way. This post explains defrost, backup heat, sizing, ductwork and 2026 Mass Save terms so you can choose between them.",
    date: "2025-08-10",
    updated: "2026-10-16",
    author: "Mass HVAC Team",
    tags: ["Heat Pumps", "Air Conditioning", "Energy Efficiency"],
    image: "https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/6998853120c0359b195a0dd9.jpeg",
    metaTitle: "Heat Pump vs Traditional AC in New England | Mass HVAC",
    metaDescription:
      "Heat pump vs. traditional AC in Massachusetts — which is right for your home? Compare costs, efficiency, rebates, and cold-weather performance.",
    content: `Most homeowners who ask me this question already have a furnace or boiler and want summer cooling. The real choice is between a central air conditioner that only moves heat out of the house, and a heat pump that does the same job in July and then runs in reverse to heat the house in January. What separates them is what happens on a cold night, and how your existing heating fits around the new equipment.

## Two machines, one refrigerant cycle

A central AC has a compressor and condenser outside and an evaporator coil inside, usually sitting on top of the furnace. Refrigerant picks up heat from indoor air and dumps it outdoors. A heat pump adds a reversing valve, so the same loop can pull heat from outdoor air and release it indoors. Cooling performance is similar. The difference shows up in the heating season, where the AC sits idle and the heat pump becomes a heating system that has to be designed, sized and backed up like one.

## What a heat pump does when it is below freezing

Cold-climate heat pumps are built to keep extracting heat from air well below freezing, though output drops as the outdoor temperature falls. That has two practical effects:

- **Capacity shrinks when you need it most.** A unit that covers the house easily on a mild winter day may fall short on the coldest nights of the year. The equipment spec sheet shows output at low temperatures, and that number matters more than the nominal size.
- **Defrost cycles are normal.** Frost builds on the outdoor coil in damp cold weather. The system briefly reverses to melt it, and you may see a cloud of steam rising off the unit. It looks alarming the first time, but it is part of normal operation. It does mean the unit needs a place where meltwater can drain and freeze without forming an ice dam under the coil.

Mount the outdoor unit on a stand or wall bracket above the usual snow line, away from a roof drip edge, and keep the area clear after storms.

## Backup heat: decide it before you buy

With central AC, backup is not a question because the furnace or boiler does all the heating. With a heat pump you choose one of three setups:

- **Heat pump as the main system, existing furnace kept as backup.** The controls switch to gas or oil below a set outdoor temperature or when the heat pump cannot keep up.
- **Heat pump with electric resistance strips in the air handler.** Simple, but strips draw a lot of current, so the electrical panel and service size need checking.
- **Heat pump covering the whole load with no fossil backup.** This only works when the load calculation shows the equipment can carry the house at the local design temperature, and it usually goes hand in hand with air sealing and insulation work.

## Sizing starts with the house, not the old unit

Replacing a 3-ton AC with a 3-ton heat pump is a common shortcut and often a poor one. Cooling and heating loads are different numbers, and in New England the heating load is usually the larger one. Before we quote anything, we assess the heating load room by room: wall and attic insulation, window area, air leakage, and the coldest temperature the system must handle. An oversized unit short-cycles in shoulder seasons and removes less humidity in summer. An undersized one leans on backup heat more than planned.

## Your ductwork decides a lot

If the house already has supply and return ducts sized for a furnace, a ducted heat pump can often use them, with the indoor coil and air handler replacing or sitting beside the furnace. Duct runs through an unheated attic lose heat in winter, so sealing and insulating them becomes part of the job. If the house heats with a boiler and has no ducts, the comparison changes. Central AC would require new ductwork either way, and at that point a ductless or small-duct heat pump is worth pricing next to it.

## Mass Save rebates and the paperwork

Rebates tilt many decisions. For equipment installed in 2026, Mass Save lists a whole-home air source heat pump rebate of $2,650 per ton, up to $8,500 per home. A partial-home system that works alongside existing heating qualifies for $1,125 per ton, up to $8,500, plus a $500 weatherization bonus and a $500 sizing bonus. Applications are due by February 28, 2027.

The house must meet the weatherization condition first: built in 2000 or later, or a Home Energy Assessment recommending less than $1,000 of weatherization, or recommendations from 2013 or later already completed. The installer has to be eligible under the Mass Save heat pump program, and income-qualified households can receive more. If your electricity comes from a municipal light plant, Mass Save heat pump rebates generally apply only if you heat with gas from a Mass Save sponsor; otherwise check your town utility's own program. Terms change, so confirm at masssave.com before signing anything.

## A quick way to decide

Central AC tends to fit when the furnace is fairly new, the ducts are in good shape, and you only want cooling. A heat pump makes more sense when the furnace or AC is near the end of its life, when you want to burn less oil or propane, or when a rebate covers a meaningful part of the cost. We lay out both options in writing on our [heat pump and mini-split page](/services/heat-pumps-ductless-mini-splits) and our [air conditioning page](/services/air-conditioning-installation-repair).

Call (508) 786-8755 to book a free written estimate for either system.
`,
  },
  {
    slug: "how-maintenance-lowers-energy-bills-massachusetts",
    title: "How Proper HVAC Maintenance Can Lower Your Energy Bills in MA",
    excerpt:
      "Clogged filters, dirty coils, a poorly tuned burner and a wrong refrigerant charge all add run time. This explains each mechanism and how to read your own utility bills for the trend.",
    date: "2025-07-05",
    updated: "2026-10-16",
    author: "Mass HVAC Team",
    tags: ["Maintenance", "Energy Efficiency", "Tips"],
    image: "https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/69988531e92bc11a12e97972.jpg",
    metaTitle: "How HVAC Maintenance Lowers Energy Bills in MA | Mass HVAC",
    metaDescription:
      "Massachusetts energy costs are among the highest in the US. Learn how regular HVAC maintenance can save up to 15% on your heating and cooling energy use.",
    content: `Heating and cooling equipment burns fuel or electricity to move heat. Anything that makes that job harder means more run time to deliver the same comfort, and run time is what shows up on the utility bill. Maintenance is about removing the small obstacles that build up between visits. It will not turn an old system into a new one, and the house itself still matters more than any tune-up. But the mechanisms are real, and knowing them helps you judge what a service visit should include.

## Airflow: the blower fights every restriction

Your furnace or air handler moves air through a filter, across a coil or heat exchanger, and through the ducts. A loaded filter, a matted coil, or crushed flex duct raises the static pressure the blower works against. Older blower motors simply move less air when that happens, so the system runs longer to finish a cycle. Newer variable-speed motors try to hold the airflow by ramping up, which draws more electricity. Either way, you pay.

A technician measures total external static pressure with a manometer and compares it to the equipment's rating. That one reading often explains long cycles, noisy vents, and uneven rooms better than any guess. Filter choice plays in here too: a dense, high-MERV filter in a slot designed for a thin one can choke a system. The fix may be a deeper filter cabinet with more surface area rather than a cheaper filter.

## Heat transfer: dirt acts as insulation

A coil or heat exchanger works by passing heat through metal. Coat that metal with dust, pet hair, or soot, and less heat gets through on each pass.

- On air conditioners and heat pumps, a dirty outdoor coil raises the pressure the compressor must reach to reject heat, and a dirty indoor coil collects less heat from the house air.
- On oil furnaces and boilers, still common in parts of New England, soot builds on the heat exchanger surfaces. An oil tune-up typically includes vacuuming those passages, replacing the nozzle and filter, and setting the burner.
- On gas equipment, buildup is usually lighter, but burners and flame sensors still collect residue that affects how cleanly the fuel burns.

## Combustion: the right mix of fuel and air

A burner set too rich wastes fuel and makes soot. Set too lean, it can run hot and unstable. The only way to know is a combustion analysis, a probe in the flue that reads oxygen, carbon monoxide, and stack temperature. Those numbers let a technician adjust the burner and confirm it is venting safely. A visit that skips this test on fuel-burning equipment is closer to an inspection than a tune-up. Combustion readings are also a safety check, which is one more reason to keep a CO alarm on every level of the house.

## Refrigerant charge: wrong in either direction costs energy

A heat pump or AC with too little refrigerant runs longer and may never reach the temperature you set. Too much can be just as harmful, raising pressures and stressing the compressor. Charge is checked by gauge readings against the manufacturer's data, and only technicians with EPA Section 608 certification may handle refrigerant. A low charge always means a leak, which should be located instead of topped off year after year.

## Controls and ducts: small leaks, steady losses

Some energy loss has nothing to do with the equipment itself:

- A thermostat mounted on an outside wall, near a lamp, or above a supply register reads the wrong temperature and calls for heat or cooling at odd times.
- Duct joints in attics, crawlspaces, and unheated basements leak conditioned air into spaces you do not live in. Sealing accessible joints with mastic is a modest job that often pays back in comfort.
- On hot water boilers, air trapped in radiators and a bad expansion tank make the boiler cycle more than it needs to. On steam systems, failed vents keep some radiators cold while the boiler keeps firing.

## How to tell whether it is working

Compare usage, not dollars, since rates change. Most utility bills show the kilowatt-hours, therms, or gallons used and the same period last year. Weather shifts those numbers too, so look for a trend over a few seasons. Shorter, steadier cycles, rooms that hold temperature, and fewer surprise service calls are the signs a system is running closer to its design.

## Where the house fits in

Maintenance tunes the machine. Air sealing and insulation reduce how much heat the machine has to replace in the first place, and in older Massachusetts homes that is often the larger opportunity. A Home Energy Assessment through Mass Save can point out where the house leaks, and that report is useful before any equipment decision.

You can see what a seasonal visit includes on our [HVAC maintenance and tune-ups page](/services/hvac-maintenance-tune-ups). If a technician finds a deeper heating problem, our [heating repair service](/services/heating-installation-repair) picks up from there.

Questions about your system? Call (508) 786-8755 for a free written estimate.
`,
  },
  {
    slug: "ductless-mini-split-guide-massachusetts-homes",
    title: "The Complete Guide to Ductless Mini-Splits for Massachusetts Homes",
    excerpt:
      "Older Massachusetts homes without ducts can take mini-splits well if the layout is planned room by room. Here is how we choose unit types, route line sets and handle drain water.",
    date: "2025-06-15",
    updated: "2026-10-16",
    author: "Mass HVAC Team",
    tags: ["Mini-Splits", "Heat Pumps", "Guide"],
    image: "https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/699885313a2afd623359c780.jpg",
    metaTitle: "Ductless Mini-Split Guide for MA Homes | Mass HVAC",
    metaDescription:
      "Everything Massachusetts homeowners need to know about ductless mini-splits: benefits, costs, Mass Save rebates, and installation process.",
    content: `A lot of Massachusetts housing was built long before anyone planned for air conditioning. Plaster walls, balloon framing, a hot water boiler, radiators under every window and no room for ducts. Ductless mini-splits suit these houses well, but the result depends on choices made at the layout stage: where each indoor unit goes, how the piping gets outside, and where the water ends up. This guide walks through those choices the way we work through them on a site visit.

## Start with how each room is used

Before talking about equipment, I walk the house and ask who uses each space and when. A home office used nine to five, a bedroom used at night, and a kitchen that heats itself at dinner time each want something different. Mini-splits are naturally zoned, since each indoor unit has its own controller, so the layout should follow the way the family lives rather than the floor plan alone.

A few patterns come up again and again:

- **Open first floor.** One well-placed head can often cover a combined living and dining area, as long as air can reach the far corners.
- **Bedrooms upstairs.** Doors stay closed at night, so a single hallway unit rarely keeps the bedrooms comfortable. Each room that matters may need its own small unit, or a ducted option that serves several rooms.
- **Finished attic or bonus room.** These spaces swing hot in summer and cold in winter and are often the first room a homeowner wants fixed.

## Three kinds of indoor units

**Wall-mounted heads** are the most common choice. They hang high on an exterior wall, are the simplest to install, and are the easiest to service. They are also the most visible, which some owners of older homes dislike.

**Ceiling cassettes** sit flush in the ceiling and blow air in several directions. They need space above the ceiling, so they work best under an attic or in a room with a dropped ceiling. Plaster ceilings can be opened for them, but that adds patching.

**Concealed ducted air handlers** hide in an attic, closet or crawlspace and feed short duct runs to two or three rooms through small grilles. On a second floor with an accessible attic, one ducted unit can replace several wall heads. The ducts must be sealed and insulated, because an attic in January is close to outdoor temperature.

## Sizing each zone

Each indoor unit is matched to the load of the space it serves, not to a rule of thumb per square foot. We assess the heating load first, since in New England it usually drives the size. An oversized head in a small bedroom cycles on and off and feels drafty. An undersized one runs flat out and still leaves the room cold. Multi-zone outdoor units add a second check: the indoor units together must fit what the outdoor unit can actually deliver.

## Line sets: the part that decides how it looks

Every indoor unit connects to the outdoor unit through a line set: two insulated copper refrigerant lines, a control wire and a condensate drain, bundled together. Routing it is the most underestimated part of the job.

- The cleanest installs put the head on an exterior wall, drill straight through, and run the lines down the outside of the house in a painted line-hide cover.
- When the head must go on an interior wall, the lines can run through a closet, a chase beside a chimney, or the attic and down an exterior wall.
- Long or twisted runs need care in brazing, pressure testing and evacuation. Line length and height limits come from the manufacturer and have to be respected.

Ask to see the planned path for every line set before you agree to a layout.

## Condensate: where the water goes

In cooling mode each head pulls water out of the air, and that water drains through the line set by gravity. Two problems show up in older homes. First, a head on an interior wall may have no downhill path outside, so a small condensate pump is needed, and pumps need occasional cleaning. Second, a drain that ends outdoors at grade can freeze shut in winter. In heating mode the outdoor unit also sheds meltwater during defrost, so place it on a stand or bracket where that water drains away from walkways and the foundation.

## Living with mini-splits

Each indoor unit has a washable filter behind the front panel. Pull it, rinse it, let it dry, and put it back every few weeks during heavy use. A clogged filter cuts airflow and can lead to coil icing in cooling mode. Once a year a technician should clean the coil and blower wheel, check the drain, and look at the outdoor unit. Keep snow cleared from the outdoor unit after storms. Leaving the system at a steady temperature usually works better than large setbacks, because mini-splits are designed to run at low speed for long stretches.

## Getting a layout you will like

A good proposal names every room served, the type of unit in each, where each line set will run, how each drain will flow, and where the outdoor unit will sit. Our [heat pump and ductless mini-split page](/services/heat-pumps-ductless-mini-splits) explains how we approach the work, and [maintenance visits](/services/hvac-maintenance-tune-ups) keep the heads clean once they are in.

For a free written estimate and a room-by-room layout, call (508) 786-8755.
`,
  },
  {
    slug: "indoor-air-quality-tips-new-england-winter",
    title: "5 Ways to Improve Indoor Air Quality During New England Winters",
    excerpt:
      "Closed-up winter houses trap moisture, combustion gases and dust. Five practical steps cover CO alarms and venting, humidity, exhaust fans, ERV or HRV fresh air, radon testing and filter choice.",
    date: "2025-05-01",
    updated: "2026-10-16",
    author: "Mass HVAC Team",
    tags: ["Indoor Air Quality", "Winter", "Health"],
    image: "https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/69988531df9bdf143b5e9eeb.jpg",
    metaTitle: "Indoor Air Quality Tips for New England Winters | Mass HVAC",
    metaDescription:
      "Improve your indoor air quality this winter. 5 expert tips for Massachusetts homeowners to breathe easier when your home is sealed up tight.",
    content: `From November to March most New England houses are closed up tight. Windows stay shut, the heating system runs for hours, and everything released indoors, from cooking smoke to shower steam to combustion gases, has fewer ways out. Most of the air quality problems we see in winter come from that mix. Here are five steps worth taking, in rough order of importance.

## 1. Make combustion safety the first priority

If anything in the house burns fuel, such as a gas or oil furnace, a boiler, a water heater, a gas range or a fireplace, carbon monoxide is the first concern. CO has no smell and no color, and early symptoms such as headache, nausea and tiredness are easy to blame on a winter cold.

- Install CO alarms on every level of the home and outside each sleeping area. Check the date on existing alarms, since sensors wear out.
- Look at how each appliance vents. Chimneys can be blocked by fallen liners, debris or animal nests. Many newer furnaces and boilers vent through plastic pipe out a side wall, and those intake and exhaust pipes can get buried by drifting snow. After a storm, clear them before anything else.
- Have the heating equipment checked once a year. A technician looks at the flame, the heat exchanger and the draft, and measures CO in the flue gas.

If a CO alarm sounds, get everyone outside and call 911 from there.

## 2. Keep humidity in a sensible range

Cold outdoor air holds little moisture, and once it leaks in and warms up, indoor air often feels very dry. Dry air can irritate sinuses and skin and may make static shocks and gaps in wood floors worse. Too much moisture causes a different problem: condensation on cold windows, mold in closets on outside walls, and damp attics.

A simple hygrometer tells you where you stand. Indoor relative humidity somewhere around 30 to 50 percent is a common target, and on the coldest days the lower part of that range is often safer, because windows and exterior walls are cold enough to collect water. If you see condensation on the glass every morning, the house is too humid for current outdoor conditions.

- Portable humidifiers need daily rinsing and regular cleaning, or they grow bacteria.
- A whole-house humidifier on a forced-air system needs its pad or panel replaced and its drain checked each season.
- Persistent high humidity usually points to a moisture source: an unvented dryer, a wet basement or missing exhaust fans.

## 3. Use exhaust fans that actually reach outdoors

Bathroom and kitchen fans are the simplest ventilation in the house, and they are often the most neglected. Run the bath fan during every shower and for a while after. Use the range hood whenever the stove is on, and especially with a gas range, since burners release combustion byproducts into the kitchen.

Check where the fans go. It is common to find bath fans that dump into the attic, or ducts that came loose years ago, which puts warm wet air right against the roof sheathing. A fan should connect to a sealed, insulated duct that ends at an exterior cap with a damper. Hold a tissue to the grille: if it barely moves, the fan or duct needs attention.

## 4. Bring in fresh air on purpose

Older houses leak, and that leakage supplies some fresh air, but not in a controlled way. As homes get air sealed and insulated, planned ventilation becomes more important. An energy recovery ventilator (ERV) or heat recovery ventilator (HRV) exhausts stale air and brings in outdoor air through a core that transfers heat between the two streams, so the incoming air arrives partly warmed. ERVs also move some moisture, which can help in dry winters. Either unit needs its filters cleaned and its core inspected on a schedule.

While you are thinking about what enters the house from below, consider a radon test. Radon is a radioactive gas from soil that can collect in basements, and the only way to know the level in your home is to test. Test kits are widely available, and winter, with the house closed up, is a reasonable time to run one.

## 5. Choose filters that match the system

On a furnace or air handler, the filter is the main tool for dust and allergens. Higher MERV ratings catch smaller particles, but a denser filter also resists airflow. Many residential systems were not designed for a high-MERV filter squeezed into a one-inch slot, and the result can be higher static pressure, louder airflow, a struggling blower and less heat delivered to the rooms.

The better approach is to have a technician measure static pressure before choosing a rating, or to add a deeper media cabinet that gives more filter area with less restriction. Check the filter monthly in heating season and replace it when it looks gray. Ductless heads have their own washable filters that need rinsing too.

## Where to go from here

None of these steps needs a remodel. Start with CO alarms and clear vents, then work through humidity, fans, fresh air and filters. Our [indoor air quality service](/services/indoor-air-quality) covers ventilation, filtration and humidity control, and the [heating service page](/services/heating-installation-repair) explains combustion and venting checks on furnaces and boilers.

Call (508) 786-8755 for a free written estimate on any of these upgrades.
`,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
