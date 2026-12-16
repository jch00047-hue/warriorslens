import React, { useMemo, useState } from "react";
import { Download, FileText, GraduationCap, Presentation } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";

const fileExt = (file) => (file ? file.split(".").pop().toUpperCase() : "DOC");

const CourseworkCard = ({ item, idx }) => {
  const isSlides =
    item.file &&
    (item.file.toLowerCase().endsWith(".pptx") || item.file.toLowerCase().endsWith(".ppt"));
  const Icon = isSlides ? Presentation : FileText;
  return (
    <a
      href={media(item.file)}
      download
      className="group relative flex flex-col bg-[#141414] border border-white/8 hover:border-[#c9a961]/60 transition-colors p-6 lg:p-7"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="font-mono-x text-[10px] tracking-[0.22em] text-[#c9a961]">
          {String(idx + 1).padStart(2, "0")} • {item.course} • {String(item.unit || "").toUpperCase()}
        </div>
        <span className="font-mono-x text-[9px] tracking-[0.25em] text-[#8a8275] shrink-0">
          {item.year}
        </span>
      </div>
      <h3 className="font-display text-xl lg:text-2xl text-[#f1ecdf] leading-snug mb-3 group-hover:text-[#c9a961] transition-colors">
        {item.title}
      </h3>
      <p className="text-[#bdb6a5] text-[14px] leading-relaxed flex-1">{item.summary}</p>
      <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] group-hover:text-[#c9a961]">
          <Icon size={13} /> {fileExt(item.file)}
        </span>
        <span className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#bdb6a5] group-hover:text-[#c9a961]">
          DOWNLOAD <Download size={12} />
        </span>
      </div>
    </a>
  );
};

const Coursework = ({ embedded = false }) => {
  const { coursework } = useContent();
  const num = "02";
  const [filter, setFilter] = useState("All");

  const items = useMemo(() => {
    const all = coursework?.items || [];
    return filter === "All" ? all : all.filter((item) => item.tag === filter);
  }, [filter, coursework?.items]);

  // Avoid an empty 1-card orphan slot when count % 3 === 2 on 3-column desktop
  const splitPair = items.length >= 5 && items.length % 3 === 2;
  const topPair = splitPair ? items.slice(0, 2) : [];
  const gridRest = splitPair ? items.slice(2) : items;

  return (
    <section
      id="coursework"
      className={`relative ${embedded ? "py-12 lg:py-16" : "py-20 lg:py-24"} bg-[#0e0e0e] border-t border-white/5`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-12 reveal">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                {num} / {String(coursework?.eyebrow || "Academic / WVU IMC").toUpperCase()}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <div className="font-display text-[#c9a961] text-lg tracking-[0.18em] mb-3">
              {String(coursework?.title || "ACCELERATED BS+MS COURSEWORK").toUpperCase()}
            </div>
            <h2 className="font-display text-5xl lg:text-7xl leading-[0.92] tracking-tight text-[#f1ecdf]">
              Strategy, branded content,{" "}
              <span className="italic font-light text-[#c9a961]">applied.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <div className="inline-flex items-center gap-2 px-3 h-7 border border-[#c9a961]/40 text-[#c9a961] font-mono-x text-[10px] tracking-[0.25em] mb-4">
              <GraduationCap size={12} /> WVU • BS+MS INTEGRATED MARKETING COMMS (4+1)
            </div>
            <p className="text-[#bdb6a5] leading-relaxed text-[15px]">{coursework?.body}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 mb-10 reveal">
          {(coursework?.courses || []).map((course, idx) => (
            <div
              key={course.code}
              className={`py-6 px-5 ${idx !== 0 ? "lg:border-l" : ""} ${
                idx % 2 === 1 ? "border-l" : ""
              } border-white/10`}
            >
              <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                {course.code}
              </div>
              <div className="font-display text-base lg:text-lg text-[#f1ecdf] mt-2 leading-snug">
                {course.title}
              </div>
              <div className="font-mono-x text-[10px] tracking-[0.2em] text-[#bdb6a5] mt-1">
                {String(course.instructor || "").toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-8 reveal">
          {(coursework?.filters || []).map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`font-mono-x text-[10px] tracking-[0.25em] px-3 h-8 inline-flex items-center border transition-colors ${
                  active
                    ? "border-[#c9a961] text-[#c9a961] bg-[#c9a961]/5"
                    : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961]/60 hover:text-[#c9a961]"
                }`}
              >
                {f.toUpperCase()}
              </button>
            );
          })}
          <span className="ml-auto self-center font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
            {String(items.length).padStart(2, "0")} /{" "}
            {String((coursework?.items || []).length).padStart(2, "0")} ENTRIES
          </span>
        </div>

        {topPair.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4 lg:gap-5 mb-4 lg:mb-5 reveal">
            {topPair.map((item, idx) => (
              <CourseworkCard key={item.id} item={item} idx={idx} />
            ))}
          </div>
        )}

        <div
          className={`grid md:grid-cols-2 ${
            gridRest.length === 2 ? "" : "lg:grid-cols-3"
          } gap-4 lg:gap-5 reveal`}
        >
          {gridRest.map((item, idx) => (
            <CourseworkCard key={item.id} item={item} idx={topPair.length + idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coursework;
