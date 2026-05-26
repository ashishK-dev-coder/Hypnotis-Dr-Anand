import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
};

/** Local paths use next/image; Cloudinary/external URLs use img for simplicity. */
export function OptimizedImage({ src, alt, className, fill, width, height }: Props) {
  const isLocal = src.startsWith("/");

  if (isLocal && width && height) {
    return (
      <Image
        alt={alt}
        className={className}
        height={height}
        src={src}
        width={width}
      />
    );
  }

  if (isLocal && fill) {
    return <Image alt={alt} className={className} fill src={src} />;
  }

  return (
    <img alt={alt} className={className} loading="lazy" src={src} />
  );
}
