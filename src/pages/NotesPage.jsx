import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Share2,
  Tag
} from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media, paragraphsOf } from "../data/content";
import PageBanner from "../components/common/PageBanner";
import Journal from "../components/Journal";
import CustomSectionList from "../components/common/CustomSectionList";
import NextLayerBar from "../components/common/NextLayerBar";
import FindOutMoreTabs from "../components/common/FindOutMoreTabs";

const estimateReadMinutes = (post) => {
  const words = paragraphsOf(post).join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
};

const NotesPage = () => {
  const { slug } = useParams();
  const { journal } = useContent();
  const posts = journal?.posts || [];
  const [copied, setCopied] = useState(false);

  if (slug) {
    const idx = posts.findIndex((p) => p.slug === slug);
    const post = idx >= 0 ? posts[idx] : null;
    if (!post) {
      return (
        <section className="pt-40 pb-32 text-center bg-[#0a0a0a]">
          <div className="max-w-xl mx-auto px-6">
            <div className="font-mono-x text-xs tracking-[0.3em] text-[#c9a961] mb-4">
              POST NOT FOUND
            </div>
            <Link
              to="/notes"
              className="inline-flex items-center gap-2 border border-[#c9a961] text-[#c9a961] px-5 h-10 font-mono-x text-xs tracking-[0.2em]"
            >
              <ArrowLeft size={13} /> BACK TO FIELD NOTES
            </Link>
          </div>
        </section>
      );
    }

    const prevPost = idx > 0 ? posts[idx - 1] : null;
    const nextPost = idx < posts.length - 1 ? posts[idx + 1] : null;

    const copyLink = async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    };

    return (
      <>
        <article className="pt-32 lg:pt-40 pb-16 lg:pb-20 bg-[#0a0a0a]">
          <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <Link
              to="/notes"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
              className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] hover:text-[#c9a961] transition-colors"
            >
              <ArrowLeft size={12} /> ALL FIELD NOTES
            </Link>

            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] border border-white/15 hover:border-[#c9a961] text-[#bdb6a5] hover:text-[#c9a961] px-3 h-8 transition-colors"
            >
              {copied ? <Check size={12} /> : <Share2 size={12} />}
              {copied ? "COPIED" : "COPY LINK"}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-6 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
            {post.date && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={11} className="text-[#c9a961]" />
                {post.date.toUpperCase()}
              </span>
            )}
            {post.category && (
              <>
                <span className="text-white/15">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#c9a961]">
                  <Tag size={11} />
                  {post.category.toUpperCase()}
                </span>
              </>
            )}
            <span className="text-white/15">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={11} className="text-[#c9a961]" />
              {estimateReadMinutes(post)} MIN READ
            </span>
          </div>

          <h1 className="font-display text-4xl lg:text-6xl text-[#f1ecdf] leading-[1.05] tracking-tight mb-6">
            {post.title}
          </h1>
          {post.dek && (
            <p className="text-[#c9a961] font-display text-xl lg:text-2xl leading-snug mb-10">
              {post.dek}
            </p>
          )}
          {post.image && (
            <figure className="mb-10">
              <img
                src={media(post.image)}
                alt={post.caption || post.title}
                loading="eager"
                className="w-full border border-white/10"
              />
              {post.caption && (
                <figcaption className="font-mono-x text-[10px] tracking-[0.18em] text-[#8a8275] mt-3 leading-relaxed">
                  {post.caption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="space-y-5 text-[#e9e3d6] text-[16.5px] leading-[1.78]">
            {paragraphsOf(post).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {post.references && post.references.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-4">
                REFERENCES
              </div>
              <ul className="space-y-3">
                {post.references.map((ref, i) => (
                  <li key={i} className="text-[#bdb6a5] text-[13.5px] leading-relaxed">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#c9a961] inline-flex items-start gap-1.5"
                    >
                      <span>{ref.text}</span>
                      <ArrowUpRight size={11} className="mt-1 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(prevPost || nextPost) && (
            <div className="mt-14 pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-4">
              {prevPost ? (
                <Link
                  to={`/notes/${prevPost.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="border border-white/10 hover:border-[#c9a961]/60 p-4 transition-colors"
                >
                  <div className="font-mono-x text-[9px] tracking-[0.25em] text-[#8a8275] mb-1 inline-flex items-center gap-1.5">
                    <ArrowLeft size={10} className="text-[#c9a961]" /> NEWER POST
                  </div>
                  <div className="font-display text-lg text-[#f1ecdf] hover:text-[#c9a961]">
                    {prevPost.title}
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
              {nextPost && (
                <Link
                  to={`/notes/${nextPost.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="border border-white/10 hover:border-[#c9a961]/60 p-4 transition-colors text-right"
                >
                  <div className="font-mono-x text-[9px] tracking-[0.25em] text-[#c9a961] mb-1 inline-flex items-center gap-1.5">
                    OLDER POST <ArrowRight size={10} />
                  </div>
                  <div className="font-display text-lg text-[#f1ecdf] hover:text-[#c9a961]">
                    {nextPost.title}
                  </div>
                </Link>
              )}
            </div>
          )}
        </div>
      </article>
      <FindOutMoreTabs
        prompt="FIND OUT MORE"
        subtitle="Explore related galleries, Fort Bliss 2026 coverage, press & assignments"
      />
      </>
    );
  }

  return (
    <>
      <PageBanner
        eyebrow="Layer 06 / Long-Form Writing"
        title="Field"
        accent="notes."
        lead="Long-form essays on combat documentation, public affairs craft, gear transitions, and what military photography does for the public record."
        meta={`${posts.length} PUBLISHED POSTS`}
      />
      <Journal embedded />
      <CustomSectionList placement="notes" />
      <NextLayerBar
        prev={{
          path: "/imc",
          title: "WVU IMC & Coursework",
          subtitle: "Campaigns & graduate strategy deliverables"
        }}
        next={{
          path: "/contact",
          title: "Request Visual Support",
          subtitle: "Send a mission brief or assignment inquiry"
        }}
      />
    </>
  );
};

export default NotesPage;
