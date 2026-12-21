import Image from "next/image";
import type { PlateData } from "@/lib/images";

type PlateProps = {
  data: PlateData;
  /** The large opening plate of a page, which drifts slightly as it scrolls away. */
  hero?: boolean;
  /** How wide the plate is drawn, for the browser to pick an image size. */
  sizes?: string;
  /** Load at once: for the first picture on a page. */
  eager?: boolean;
};

/** An engraved plate: the picture inside a plate mark, captioned as in a naturalist's folio. */
export function Plate({
  data,
  hero = false,
  sizes = "(min-width: 76rem) 72rem, 94vw",
  eager = hero,
}: PlateProps) {
  return (
    <figure className={hero ? "plate plate--hero" : "plate"}>
      <div className="plate-frame">
        <Image
          src={data.src}
          alt={data.alt}
          placeholder="blur"
          sizes={sizes}
          preload={eager}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
      </div>
      <figcaption className="plate-caption">
        <span className="no">{data.number}</span>
        <span className="title">
          <span className="latin">{data.latin}</span>
          <span className="gloss">{data.gloss}</span>
        </span>
        <span className="pl">{data.plate}</span>
      </figcaption>
    </figure>
  );
}
