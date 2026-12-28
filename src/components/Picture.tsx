import type { ImageSource } from "@/lib/images";

interface Props {
  image: ImageSource;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Responsive WebP image. The next/image optimizer needs a server, which a static export does not have. */
export function Picture({ image, alt, sizes, priority = false, className }: Props) {
  const file = (width: number) => `${image.base}-${width}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- files are pre-sized, see comment above
    <img
      className={className}
      src={file(image.widths[1])}
      srcSet={image.widths.map((width) => `${file(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
