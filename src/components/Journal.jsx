import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Calendar, Check, Clock, Mail, Rss, Tag } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media, paragraphsOf, PUBLIC_ROOT } from "../data/content";

const estimateReadMinutes = (post) => {
  const words = paragraphsOf(post).join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
};

const Journal = ({ embedded = false }) => {
  const { journal, site } = useContent();
  const posts = useMemo(() => journal?.posts || [], [journal?.posts]);

  const [category, setCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const categories = useMemo(() => {
    const set = new Set(["All"]);
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [posts]);

  const visiblePosts = useMemo(() => {
    if (category === "All") return posts;
    return posts.filter((p) => p.category === category);
  }, [posts, category]);

  const subscribeEndpoint = site?.subscribeEndpoint || "";
  const contactEmail = site?.contactEmail || site?.email || "juliochernandez18@gmail.com";

  if (!posts.length) return null;

  const featured = visiblePosts[0] || posts[0];
  const rest = visiblePosts.slice(1);

  const onSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !/.+@.+\..+/.test(email)) {
      setStatus("error");
      return;
    }
    if (!subscribeEndpoint) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
        "Subscribe to Warrior’s Lens blog"
      )}&body=${encodeURIComponent(
        `Please add me to the Warrior’s Lens blog list.\n\nEmail: ${email}\n`
      )}`;
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(subscribeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email,
          _subject: "New Warrior’s Lens blog subscriber",
          source: "warriorslens.blog"
        })
      });
      if (res.ok) {
        setStatus("sent");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="field-notes"
      className={`relative ${embedded ? "py-12 lg:py-16" : "py-16 lg:py-20 border-t border-white/5"} bg-[#0d0d0d]`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        {!embedded && (
          <>
            <div className="flex items-center gap-4 mb-10 reveal">
              <span className="font-mono-x text-[10px] tracking-[0.35em] text-[#c9a961]">
                01 / FIELD NOTES
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="font-mono-x text-[10px] tracking-[0.35em] text-[#8a8275]">
                BLOG · LONG FORM
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 mb-12 reveal">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 mb-3">
                  <BookOpen size={14} className="text-[#c9a961]" />
                  <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                    BLOG
                  </span>
                </div>
                <h2 className="font-display text-3xl lg:text-5xl leading-[0.95] tracking-tight text-[#f1ecdf]">
                  Stories from the{" "}
                  <span className="italic font-light text-[#c9a961]">other side of the lens.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pt-2">
                <p className="text-[#bdb6a5] leading-relaxed text-[14px]">
                  Long-form posts on combat documentation, public affairs craft, and what military photography actually does for the public record.
                </p>
              </div>
            </div>
          </>
        )}

        {/* Category filter bar */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 reveal">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`font-mono-x text-[10px] tracking-[0.22em] px-3.5 h-8 border transition-colors ${
                      active
                        ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                        : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961]"
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                );
              })}
            </div>
            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              {visiblePosts.length} {visiblePosts.length === 1 ? "ENTRY" : "ENTRIES"}
            </span>
          </div>
        )}

        {/* Featured essay */}
        {featured && (
          <article className="reveal mb-12 lg:mb-14">
            <Link
              to={`/notes/${featured.slug}`}
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
              className="group block bg-[#121212] border border-white/10 hover:border-[#c9a961]/60 transition-colors p-5 lg:p-8"
            >
              <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="relative overflow-hidden border border-white/10 bg-black">
                    {featured.image && (
                      <img
                        src={media(featured.image)}
                        alt={featured.caption || featured.title}
                        loading="eager"
                        className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="absolute top-3 left-3 inline-flex items-center gap-2 bg-[#0a0a0a]/85 backdrop-blur-sm border border-[#c9a961]/40 px-3 h-7 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
                      LATEST DISPATCH
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 mb-4 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                    {featured.date && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={11} className="text-[#c9a961]" />
                        {featured.date.toUpperCase()}
                      </span>
                    )}
                    {featured.category && (
                      <>
                        <span className="text-white/15">·</span>
                        <span className="inline-flex items-center gap-1.5 text-[#c9a961]">
                          <Tag size={11} />
                          {featured.category.toUpperCase()}
                        </span>
                      </>
                    )}
                    <span className="text-white/15">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={11} className="text-[#c9a961]" />
                      {estimateReadMinutes(featured)} MIN READ
                    </span>
                  </div>

                  <h3 className="font-display text-3xl lg:text-5xl text-[#f1ecdf] leading-[1.04] tracking-tight mb-4 group-hover:text-[#c9a961] transition-colors">
                    {featured.title}
                  </h3>

                  {featured.dek && (
                    <p className="text-[#bdb6a5] text-[15px] leading-relaxed mb-5">
                      {featured.dek}
                    </p>
                  )}

                  {featured.caption && (
                    <p className="font-mono-x text-[10px] tracking-[0.15em] text-[#8a8275] mb-6 line-clamp-2">
                      {featured.caption}
                    </p>
                  )}

                  <span className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] text-[#c9a961] border-b border-[#c9a961]/40 pb-1">
                    READ ARTICLE <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        )}

        {/* Remaining posts grid — automatically fits 1, 2, or 3 columns without orphan empty slots */}
        {rest.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-6 reveal">
              <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#8a8275]">
                EARLIER FIELD NOTES ({rest.length})
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <div
              className={`grid gap-5 lg:gap-6 reveal ${
                rest.length === 1
                  ? "md:grid-cols-1 max-w-2xl"
                  : rest.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  to={`/notes/${post.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="group flex flex-col text-left bg-[#141414] border border-white/8 hover:border-[#c9a961]/60 transition-colors overflow-hidden"
                >
                  {post.image && (
                    <figure className="relative aspect-[3/2] overflow-hidden w-full bg-black">
                      <img
                        src={media(post.image)}
                        alt={post.caption || post.title}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </figure>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3 font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275]">
                      {post.date && <span>{post.date.toUpperCase()}</span>}
                      {post.category && (
                        <>
                          <span className="text-white/15">·</span>
                          <span className="text-[#c9a961]">{post.category.toUpperCase()}</span>
                        </>
                      )}
                      <span className="text-white/15">·</span>
                      <span>{estimateReadMinutes(post)} MIN</span>
                    </div>
                    <h4 className="font-display text-xl lg:text-2xl text-[#f1ecdf] leading-snug mb-3 group-hover:text-[#c9a961] transition-colors">
                      {post.title}
                    </h4>
                    {post.dek && (
                      <p className="text-[#bdb6a5] text-[13.5px] leading-relaxed mb-4 flex-1">
                        {post.dek}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] mt-auto">
                      READ ARTICLE <ArrowUpRight size={11} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Email subscribe & RSS bar placed after the articles */}
        <div className="reveal border border-white/10 bg-[#141414] px-6 py-6 lg:px-8 lg:py-7">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-2">
                <Mail size={14} className="text-[#c9a961]" />
                <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                  GET NEW POSTS BY EMAIL
                </span>
              </div>
              <p className="text-[#bdb6a5] text-[14px] leading-relaxed">
                Drop your email to receive a short note when a new field essay drops, or follow via{" "}
                <a
                  href={`${PUBLIC_ROOT}/feed.xml`}
                  className="text-[#c9a961] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  RSS <Rss size={11} />
                </a>
                .
              </p>
            </div>

            <form
              onSubmit={onSubscribe}
              className="lg:col-span-5 flex flex-col sm:flex-row gap-2"
              noValidate
            >
              <label htmlFor="blog-subscribe-email" className="sr-only">
                Email address
              </label>
              <input
                id="blog-subscribe-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error" || status === "sent") setStatus("idle");
                }}
                disabled={status === "sending"}
                aria-invalid={status === "error"}
                className="flex-1 bg-[#0a0a0a] border border-white/15 px-3 h-10 text-[#f1ecdf] text-[14px] placeholder:text-[#6a6357] focus:outline-none focus:border-[#c9a961]"
              />
              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="h-10 px-4 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0a] transition-colors font-mono-x text-[10px] tracking-[0.3em] inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === "sent" ? (
                  <>
                    SUBSCRIBED <Check size={12} />
                  </>
                ) : status === "sending" ? (
                  "SENDING…"
                ) : (
                  "SUBSCRIBE"
                )}
              </button>
            </form>
          </div>
          {status === "error" && (
            <p className="mt-3 font-mono-x text-[10px] tracking-[0.2em] text-[#d97e6f]">
              {email && /.+@.+\..+/.test(email)
                ? "COULDN’T REACH THE LIST RIGHT NOW — TRY AGAIN OR EMAIL DIRECTLY."
                : "PLEASE ENTER A VALID EMAIL ADDRESS."}
            </p>
          )}
          {status === "sent" && subscribeEndpoint && (
            <p className="mt-3 font-mono-x text-[10px] tracking-[0.2em] text-[#c9a961]">
              YOU’RE ON THE LIST. THANK YOU.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Journal;
