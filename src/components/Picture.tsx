import type { Img } from '../content/projects';

interface PictureProps {
  img: Img;
  /** The `sizes` attribute: how wide the image is shown at each breakpoint. */
  sizes: string;
  alt?: string;
  className?: string;
  /** Load straight away (for an image at the top of the page); otherwise lazy. */
  eager?: boolean;
}

export function Picture({ img, sizes, alt, className, eager = false }: PictureProps) {
  const largest = img.widths[img.widths.length - 1];
  return (
    <img
      className={className}
      src={`${img.src}-${largest}.webp`}
      srcSet={img.widths.map((w) => `${img.src}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt ?? img.alt ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}
