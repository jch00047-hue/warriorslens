import React from "react";
import { Check } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";

const About = () => {
  const { about, site, hero, press } = useContent();
  const num = "01";
  const lineage = about.lineage || [];
  const dvidsCount =
    (hero?.stats || []).find((s) => /dvids/i.test(s.label || ""))?.value || "583";
  const pressCount = (press?.items || []).length || 55;

  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-14 reveal">
          <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
            {num} / {String(about.eyebrow || "About").toUpperCase()}
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 reveal">
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={media(about.portrait)}
                  alt={`${site.rank} ${site.owner}`}
                  className="w-full h-full object-cover grayscale-[0.15] cine-img"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#c9a961] text-[#0a0a0a] px-4 py-2">
                <div className="font-mono-x text-[10px] tracking-[0.25em]">
                  {site.rank} • {site.branch}
                </div>
                <div className="font-display tracking-wide text-base">
                  {site.owner.toUpperCase()}
                </div>
              </div>
              <div className="absolute -top-3 -left-3 w-16 h-16 border border-[#c9a961]/40" />
            </div>

            {lineage.length > 0 && (
              <div className="mt-10 border border-white/10 bg-[#0e0e0e] p-5 lg:p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                    MOS LINEAGE
                  </span>
                  <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                    {Math.max(13, new Date().getFullYear() - 2013)} YRS · {lineage.length} SPECIALTIES
                  </span>
                </div>
                <ol className="space-y-2.5">
                  {lineage.map((m) => (
                    <li
                      key={m.code}
                      className={`flex items-baseline gap-3 border-l-2 pl-3 py-1 ${
                        m.current ? "border-[#c9a961]" : "border-white/10"
                      }`}
                    >
                      <span
                        className={`font-mono-x text-[12px] tracking-[0.15em] w-10 shrink-0 ${
                          m.current ? "text-[#c9a961]" : "text-[#e9e3d6]"
                        }`}
                      >
                        {m.code}
                      </span>
                      <span className="text-[#bdb6a5] text-[12.5px] leading-snug flex-1">
                        {m.label}
                      </span>
                      <span className="font-mono-x text-[9.5px] tracking-[0.2em] text-[#8a8275] shrink-0">
                        {String(m.years || "").toUpperCase()}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <h2 className="reveal font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#f1ecdf] tracking-tight">
              {about.heading}
            </h2>
            <div className="mt-8 space-y-6 max-w-2xl text-[#bdb6a5] text-base lg:text-[17px] leading-[1.75] reveal">
              {(about.body || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 border border-white/10 bg-[#0e0e0e] p-5 reveal">
              <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-3">
                ASSIGNMENT READINESS &amp; CREDENTIALS
              </div>
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                <div>
                  <dt className="font-mono-x text-[9px] tracking-[0.22em] text-[#8a8275]">
                    HOME STATION
                  </dt>
                  <dd className="text-[#e9e3d6] mt-0.5">{site.location}</dd>
                </div>
                <div>
                  <dt className="font-mono-x text-[9px] tracking-[0.22em] text-[#8a8275]">
                    DISCIPLINES
                  </dt>
                  <dd className="text-[#e9e3d6] mt-0.5">Stills · Video · Graphics · IMC Strategy</dd>
                </div>
                <div>
                  <dt className="font-mono-x text-[9px] tracking-[0.22em] text-[#8a8275]">
                    DEPLOYMENT LEAD EXPERIENCE
                  </dt>
                  <dd className="text-[#e9e3d6] mt-0.5">CJTF–OIR (Iraq/Syria) · NAVCENT PA (Bahrain)</dd>
                </div>
                <div>
                  <dt className="font-mono-x text-[9px] tracking-[0.22em] text-[#8a8275]">
                    DVIDS ARCHIVE
                  </dt>
                  <dd className="text-[#e9e3d6] mt-0.5">
                    {dvidsCount}+ released DoD assets · {pressCount}+ press publications
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-3 max-w-xl reveal">
              {(about.highlights || []).map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-3 border border-white/10 px-4 py-3 hover:border-[#c9a961]/60 transition-colors"
                >
                  <Check size={16} className="text-[#c9a961] shrink-0" />
                  <span className="text-sm text-[#e9e3d6]">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
