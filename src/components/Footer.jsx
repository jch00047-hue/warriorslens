import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../data/ContentProvider";

const Footer = () => {
  const { site, nav } = useContent();

  return (
    <footer className="bg-[#080808] border-t border-white/5">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h3 className="font-display text-5xl lg:text-7xl text-[#f1ecdf] tracking-tight leading-[0.9]">
              Capture the <span className="italic font-light text-[#c9a961]">mission.</span>
            </h3>
            <p className="mt-5 max-w-md text-[#8a8275]">{site.tagline}</p>
          </div>

          <div className="lg:col-span-2">
            <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#5a5446] mb-3">
              LAYERS
            </div>
            <ul className="space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                    className="text-[#bdb6a5] hover:text-[#c9a961] link-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="text-[#bdb6a5] hover:text-[#c9a961] link-underline"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#5a5446] mb-3">
              CONTACT
            </div>
            <ul className="space-y-2 text-sm text-[#bdb6a5]">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-[#c9a961] link-underline sm:whitespace-nowrap break-words"
                >
                  {site.email}
                </a>
              </li>
              {site.emailMil && (
                <li>
                  <a
                    href={`mailto:${site.emailMil}`}
                    className="hover:text-[#c9a961] link-underline sm:whitespace-nowrap break-words"
                  >
                    {site.emailMil}
                  </a>
                </li>
              )}
              <li>{site.location}</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#5a5446] mb-3">
              SOCIAL
            </div>
            <ul className="space-y-2 text-sm">
              {site.socials?.linkedin && (
                <li>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#bdb6a5] hover:text-[#c9a961] link-underline"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              {site.socials?.dvids && (
                <li>
                  <a
                    href={site.socials.dvids}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#bdb6a5] hover:text-[#c9a961] link-underline"
                  >
                    DVIDS Portfolio
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pr-16 font-mono-x text-[10px] tracking-[0.3em] text-[#5a5446]">
          <div>
            © {new Date().getFullYear()} {String(site.brand || "WARRIOR’S LENS").toUpperCase()} •{" "}
            {site.owner.toUpperCase()}
          </div>
          <div>BUILT FOR THE FIELD — NOT FOR THE FEED</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
