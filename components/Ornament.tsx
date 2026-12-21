import Image, { type StaticImageData } from "next/image";

type OrnamentProps = {
  src: StaticImageData;
  className?: string;
  /** How wide the ornament is drawn, for the browser to pick an image size. */
  sizes: string;
  /** Load at once: for ornaments in the first screen. */
  eager?: boolean;
};

/** A cut-out engraving set on the paper. Purely decorative, so hidden from assistive technology. */
export function Ornament({ src, className, sizes, eager = false }: OrnamentProps) {
  return (
    <div className={className ? `ornament ${className}` : "ornament"} aria-hidden="true">
      <Image src={src} alt="" sizes={sizes} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}
