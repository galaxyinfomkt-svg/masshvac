import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, Flame, Snowflake, Wind, Wrench, AirVent } from "lucide-react";
import { services } from "@/data/services";
import ScrollReveal from "@/components/ScrollReveal";
import MapSection from "@/components/MapSection";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/data/company";

const serviceIcons = [Flame, Snowflake, Wind, Wrench, AirVent];

// Card text written for this page only (the home shows services.ts description; repeating it made the two pages twins).
const cardText: Record<string, string> = {
  "heating-installation-repair": "Gas and oil furnaces, hot water and steam boilers: no-heat calls, repairs, and replacements sized from a heating load assessment of the house.",
  "air-conditioning-installation-repair": "Central air for houses with ducts, from a warm-air complaint to a new condenser and coil, with the refrigerant work and drainage checked before we leave.",
  "heat-pumps-ductless-mini-splits": "Ducted and ductless heat pumps for whole houses, additions and rooms the old system never reached, with Mass Save paperwork explained up front.",
  "hvac-maintenance-tune-ups": "A fall visit for the furnace or boiler and a spring visit for cooling: cleaning, safety checks and measurements written down for the next visit.",
  "indoor-air-quality": "Filtration, humidity control, fresh-air ventilation and duct work for houses that feel stuffy, dusty or damp, starting with what is actually in the air.",
};

export const metadata: Metadata = buildMetadata({
  title: "HVAC Services in Milford & MetroWest, MA",
  description: "Heating, AC, heat pumps, ductless mini-splits, maintenance and indoor air quality for Milford and MetroWest, MA homes. Call (508) 786-8755.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}` },
              { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
            ],
          }),
        }}
      />

      {/* Service List JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "HVAC Services by Mass HVAC",
            description:
              "HVAC services in Milford and MetroWest, MA: heating, cooling, heat pumps, mini-splits, maintenance and indoor air quality.",
            numberOfItems: services.length,
            itemListElement: services.map((service, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: service.name,
              url: `${SITE_URL}/services/${service.slug}`,
            })),
          }),
        }}
      />

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <Image
          src="https://assets.cdn.filesafe.space/sZJvTMNScvm4zh9WxYtH/media/69988531e92bc1302fe9796c.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 hero-overlay-premium" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-accent font-semibold">Services</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our HVAC <span className="text-accent">Services</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Five kinds of work, one shop in Milford: pick the system you have or the one you are weighing, and each
            page walks through how the job is done in MetroWest houses.
          </p>
          <div className="accent-divider mt-8" />
        </div>
      </section>

      {/* Comparison Table — optimized for AI citation (per optimize-for-ai SKILL.md §Comparison articles) */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-5xl px-4">
          <ScrollReveal className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3">
              Quick Comparison
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Furnace vs. Heat Pump in <span className="text-accent">MetroWest MA</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              The two heating systems homeowners ask us to compare most often, side by side on how they work, what the house needs and Mass Save eligibility.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white" role="region" aria-label="Furnace vs. heat pump comparison" tabIndex={0}>
              <table className="w-full min-w-[560px] text-left">
                <caption className="sr-only">Gas furnace compared with a cold-climate heat pump for MetroWest homes</caption>
                <thead className="bg-primary text-white">
                  <tr>
                    <th scope="col" className="px-4 sm:px-6 py-4 text-sm font-bold uppercase tracking-wider">Factor</th>
                    <th scope="col" className="px-4 sm:px-6 py-4 text-sm font-bold uppercase tracking-wider">Gas Furnace</th>
                    <th scope="col" className="px-4 sm:px-6 py-4 text-sm font-bold uppercase tracking-wider">Cold-Climate Heat Pump</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {[
                    { factor: "How it makes heat", a: "Burns natural gas; a heat exchanger warms the air the blower pushes through the ducts", b: "Uses refrigerant to pull heat out of outdoor air and move it indoors, even in winter" },
                    { factor: "What the house needs", a: "A gas line, a flue or sidewall vent, and a gas permit with a town inspection", b: "A dedicated electrical circuit, a pad or wall bracket outdoors, and a route for condensate" },
                    { factor: "Mass Save rebate (2026)", a: "Not part of the heat pump rebate", b: "Whole-home: $2,650 per ton, up to $8,500 per home, once the weatherization requirement is met" },
                    { factor: "On the coldest nights", a: "Output stays the same as the outdoor temperature drops", b: "Cold-climate models keep heating with less output; many homes keep the old system as backup" },
                    { factor: "Summer cooling", a: "None on its own; needs a separate air conditioner", b: "Same equipment heats and cools" },
                    { factor: "How it is sized", a: "From a heating load assessment of the house, not the old unit's label", b: "From a heating load assessment, room by room for ductless heads" },
                    { factor: "Often a fit for", a: "Homes already on natural gas with good ductwork", b: "Oil, propane or electric-heated homes, additions, rooms without ducts" },
                  ].map((row) => (
                    <tr key={row.factor} className="hover:bg-gray-50">
                      <th scope="row" className="px-4 sm:px-6 py-4 font-semibold text-primary">{row.factor}</th>
                      <td className="px-4 sm:px-6 py-4 text-gray-700">{row.a}</td>
                      <td className="px-4 sm:px-6 py-4 text-gray-700">{row.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-600 mt-4 leading-relaxed">
              Mass Save terms are from the 2026 program (masssave.com) and can change: the home has to meet the weatherization requirement first and the work must be done by an eligible Mass Save heat pump installer.
              Towns with a municipal electric utility (e.g. Hudson, Concord, Shrewsbury, Wellesley) run their own rebate programs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              HVAC Services for <span className="text-accent">Milford &amp; MetroWest</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Based in Milford, with a free written estimate before any work starts.
            </p>
          </ScrollReveal>

          <div className="space-y-8">
            {services.map((service, i) => {
              const Icon = serviceIcons[i];
              const isEven = i % 2 === 0;
              return (
                <ScrollReveal key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group grid grid-cols-1 md:grid-cols-2 bg-white rounded-xl overflow-hidden card-premium"
                  >
                    <div className={`relative h-72 md:h-auto overflow-hidden ${isEven ? "" : "md:order-2"}`}>
                      <Image
                        src={service.heroImage}
                        alt={`${service.name} by Mass HVAC`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-5 left-5 w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(200,16,46,0.3)]">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <div className={`p-8 md:p-10 flex flex-col justify-center ${isEven ? "" : "md:order-1"}`}>
                      <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-6">{cardText[service.slug] ?? service.description}</p>
                      <div className="mb-6">
                        <p className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-3">
                          Common Issues We Solve:
                        </p>
                        <ul className="space-y-2">
                          {service.painPoints.slice(0, 3).map((point) => (
                            <li key={point} className="flex items-start gap-2.5 text-sm text-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <span className="inline-flex items-center text-accent font-bold text-sm">
                        View Service Details{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-12 bg-accent">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Need Emergency HVAC Service?</h2>
              <p className="text-white">Furnace quiet, AC blowing warm, a smell you do not like? The emergency line is open day and night.</p>
            </div>
            <a
              href="tel:+15087868755"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-bold rounded-lg hover:bg-primary transition-all duration-300 hover:scale-105 shrink-0 shadow-[0_4px_15px_rgba(0,0,0,0.3)]"
            >
              <Phone className="w-5 h-5" />
              (508) 786-8755
            </a>
          </div>
        </div>
      </section>

      <MapSection />
    </>
  );
}
