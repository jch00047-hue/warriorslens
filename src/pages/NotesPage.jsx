import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Calendar, Tag } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media, paragraphsOf } from "../data/content";
import PageBanner from "../components/common/PageBanner";
import Journal from "../components/Journal";
import CustomSectionList from "../components/common/CustomSectionList";

const NotesPage = () => {
  const { slug } = useParams();
  const { journal } = useContent();
  const posts = journal?.posts || [];

  if (slug) {
    const post = posts.find((p) => p.slug === slug);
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

    return (
      <article className="pt-32 lg:pt-40 pb-24 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <Link
            to="/notes"
            onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
            className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] hover:text-[#c9a961] transition-colors mb-8"
          >
            <ArrowLeft size={12} /> ALL FIELD NOTES
          </Link>

          <div className="flex items-center gap-3 mb-6 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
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
          </div>

          <h1 className="font-display text-4xl lg:text-6xl text-[#f1ecdf] leading-[1.05] tracking-tight mb-8">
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
                className="w-full border border-white/10"
              />
              {post.caption && (
                <figcaption className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275] mt-3 leading-relaxed">
                  {post.caption.toUpperCase()}
                </figcaption>
              )}
            </figure>
          )}

          <div className="space-y-5 text-[#e9e3d6] text-[16.5px] leading-[1.75]">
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
        </div>
      </article>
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
      <Journal />
      <CustomSectionList placement="notes" />
    </>
  );
};

export default NotesPage;
