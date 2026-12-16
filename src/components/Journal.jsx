import React, { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Calendar, Check, Mail, Rss, Tag, X } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media, paragraphsOf, PUBLIC_ROOT } from "../data/content";

const Journal = () => {
  const { journal, site, sectionMeta } = useContent();
  const num = sectionMeta?.["field-notes"]?.number || "09";
  const posts = journal?.posts || [];

  const [openSlug, setOpenSlug] = useState(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const subscribeEndpoint = site?.subscribeEndpoint || "";
  const contactEmail = site?.contactEmail || site?.email || "juliochernandez18@gmail.com";

  const close = useCallback(() => setOpenSlug(null), []);

  useEffect(() => {
    if (!openSlug) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openSlug, close]);

  if (!posts.length) return null;

  const featured = posts[0];
  const rest = posts.slice(1);
  const activePost = posts.find((p) => p.slug === openSlug);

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
    <section id="field-notes" className="relative py-16 lg:py-20 bg-[#0d0d0d] border-t border-white/5">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-10 lg:mb-12 reveal">
          <span className="font-mono-x text-[10px] tracking-[0.35em] text-[#c9a961]">
            {num} / FIELD NOTES
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="font-mono-x text-[10px] tracking-[0.35em] text-[#8a8275]">
            BLOG · LONG FORM
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12 lg:mb-14 reveal">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-3">
              <BookOpen size={14} className="text-[#c9a961]" />
              <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">BLOG</span>
            </div>
            <h2 className="font-display text-3xl lg:text-5xl leading-[0.95] tracking-tight text-[#f1ecdf]">
              Stories from the{" "}
              <span className="italic font-light text-[#c9a961]">other side of the lens.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="text-[#bdb6a5] leading-relaxed text-[14px]">
              Long-form posts on combat documentation, public affairs craft, and what military photography actually does for the public record. New entries posted as the field changes.
            </p>
          </div>
        </div>

        {/* Email subscribe bar */}
        <div className="reveal mb-12 lg:mb-14 border border-white/10 bg-[#141414] px-6 py-6 lg:px-8 lg:py-7">
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-3">
                <Mail size={14} className="text-[#c9a961]" />
                <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                  GET NEW POSTS BY EMAIL
                </span>
              </div>
              <p className="text-[#bdb6a5] text-[14px] leading-relaxed">
                Drop your email and you’ll get a short note whenever a new post goes up — no marketing, no list rental, unsubscribe any time. Prefer a reader? Subscribe via{" "}
                <a
                  href={`${PUBLIC_ROOT}/feed.xml`}
                  className="text-[#c9a961] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  RSS <Rss size={11} />
                </a>{" "}
                instead.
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

        {/* Featured essay */}
        <article className="reveal mb-12 lg:mb-16">
          <button
            type="button"
            onClick={() => setOpenSlug(featured.slug)}
            className="group block w-full text-left"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <figure className="relative overflow-hidden border border-white/10">
                  {featured.image && (
                    <img
                      src={media(featured.image)}
                      alt={featured.caption || featured.title}
                      loading="lazy"
                      className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-2 bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#c9a961]/40 px-3 h-7 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
                    FEATURED ESSAY
                  </div>
                </figure>
                {featured.caption && (
                  <figcaption className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275] mt-3 leading-relaxed">
                    {featured.caption.toUpperCase()}
                  </figcaption>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-4 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                  {featured.date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={11} className="text-[#c9a961]" />
                      {featured.date.toUpperCase()}
                    </span>
                  )}
                  {featured.category && (
                    <>
                      <span className="text-white/15">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Tag size={11} className="text-[#c9a961]" />
                        {featured.category.toUpperCase()}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-display text-3xl lg:text-5xl text-[#f1ecdf] leading-[1.05] tracking-tight mb-5 group-hover:text-[#c9a961] transition-colors">
                  {featured.title}
                </h3>
                {featured.dek && (
                  <p className="text-[#bdb6a5] text-[15px] leading-relaxed mb-6">
                    {featured.dek}
                  </p>
                )}
                <span className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] text-[#c9a961] border-b border-[#c9a961]/40 pb-1">
                  READ POST <ArrowUpRight size={13} />
                </span>
              </div>
            </div>
          </button>
        </article>

        {rest.length === 0 ? (
          <div className="reveal mt-10 flex items-center gap-4 font-mono-x text-[10px] tracking-[0.3em] text-[#8a8275]">
            <span className="h-px w-12 bg-white/10" />
            <span>MORE POSTS DROP AS THE FIELD CHANGES</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-6 reveal">
              <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#8a8275]">
                MORE POSTS
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 reveal">
              {rest.map((post) => (
                <button
                  key={post.slug}
                  type="button"
                  onClick={() => setOpenSlug(post.slug)}
                  className="group flex flex-col text-left bg-[#141414] border border-white/8 hover:border-[#c9a961]/60 transition-colors overflow-hidden"
                >
                  {post.image && (
                    <figure className="relative aspect-[3/2] overflow-hidden w-full">
                      <img
                        src={media(post.image)}
                        alt={post.caption || post.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </figure>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                      {post.date && <span>{post.date.toUpperCase()}</span>}
                      {post.category && (
                        <>
                          <span className="text-white/15">·</span>
                          <span className="text-[#c9a961]">{post.category.toUpperCase()}</span>
                        </>
                      )}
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
                      READ POST <ArrowUpRight size={11} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Essay modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-[80] bg-[#0a0a0a]/95 backdrop-blur-md overflow-y-auto"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <button
            type="button"
            onClick={close}
            className="fixed top-5 right-5 z-10 w-11 h-11 grid place-items-center bg-[#141414] border border-white/15 hover:border-[#c9a961] text-[#bdb6a5] hover:text-[#c9a961] transition-colors"
            aria-label="Close post"
          >
            <X size={18} />
          </button>

          <article
            className="max-w-3xl mx-auto px-6 lg:px-10 py-20 lg:py-28"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-6 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              {activePost.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={11} className="text-[#c9a961]" />
                  {activePost.date.toUpperCase()}
                </span>
              )}
              {activePost.category && (
                <>
                  <span className="text-white/15">·</span>
                  <span className="inline-flex items-center gap-1.5 text-[#c9a961]">
                    <Tag size={11} />
                    {activePost.category.toUpperCase()}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-4xl lg:text-6xl text-[#f1ecdf] leading-[1.05] tracking-tight mb-8">
              {activePost.title}
            </h1>
            {activePost.dek && (
              <p className="text-[#c9a961] font-display text-xl lg:text-2xl leading-snug mb-10">
                {activePost.dek}
              </p>
            )}
            {activePost.image && (
              <figure className="mb-10">
                <img
                  src={media(activePost.image)}
                  alt={activePost.caption || activePost.title}
                  className="w-full border border-white/10"
                />
                {activePost.caption && (
                  <figcaption className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275] mt-3 leading-relaxed">
                    {activePost.caption.toUpperCase()}
                  </figcaption>
                )}
              </figure>
            )}

            <div className="space-y-5 text-[#e9e3d6] text-[16.5px] leading-[1.75]">
              {paragraphsOf(activePost).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {activePost.references && activePost.references.length > 0 && (
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-4">
                  REFERENCES
                </div>
                <ul className="space-y-3">
                  {activePost.references.map((ref, i) => (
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
          </article>
        </div>
      )}
    </section>
  );
};

export default Journal;
