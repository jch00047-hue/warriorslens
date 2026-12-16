import React from "react";
import { media, webpSrcSet } from "../../data/content";

/**
 * Renders a responsive <picture> element with WebP srcset when local
 * variants exist, falling back cleanly to a standard <img>.
 */
const ResponsivePicture = React.forwardRef(
  ({ src, alt = "", sizes = "(max-width: 640px) 90vw, (max-width: 1280px) 50vw, 33vw", className = "", loading = "lazy", decoding = "async", ...rest }, ref) => {
    const resolved = media(src);
    const srcSet = webpSrcSet(src);

    if (!srcSet) {
      return (
        <img
          ref={ref}
          src={resolved}
          alt={alt}
          className={className}
          loading={loading}
          decoding={decoding}
          {...rest}
        />
      );
    }

    return (
      <picture>
        <source type="image/webp" srcSet={srcSet} sizes={sizes} />
        <img
          ref={ref}
          src={resolved}
          alt={alt}
          className={className}
          loading={loading}
          decoding={decoding}
          {...rest}
        />
      </picture>
    );
  }
);

ResponsivePicture.displayName = "ResponsivePicture";

export default ResponsivePicture;
