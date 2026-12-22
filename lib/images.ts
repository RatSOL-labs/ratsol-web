/**
 * Every image on the site, in one place. All files live under assets/images and are imported
 * statically, so Next.js knows their size, makes a blur placeholder, and serves them under a
 * content-hashed URL that browsers may cache for good.
 */
import arcade from "@/assets/images/ornaments/arcade.webp";
import crest from "@/assets/images/ornaments/crest.webp";
import fountain from "@/assets/images/ornaments/fountain.webp";
import pillar from "@/assets/images/ornaments/pillar.webp";
import urn from "@/assets/images/ornaments/urn.webp";
import plate1 from "@/assets/images/plates/plate-1-scroll.jpg";
import plate2 from "@/assets/images/plates/plate-2-fountain.jpg";
import plate3 from "@/assets/images/plates/plate-3-procession.jpg";
import plate4 from "@/assets/images/plates/plate-4-errand.jpg";
import plate5 from "@/assets/images/plates/plate-5-terrace.jpg";
import type { StaticImageData } from "next/image";

export type PlateData = {
  src: StaticImageData;
  alt: string;
  /** Arabic, top left of an engraved plate: "No. 1". */
  number: string;
  /** Roman, top right: "Plate I". */
  plate: string;
  latin: string;
  gloss: string;
};

/** The engraved plates, each captioned as in a naturalist's folio. */
export const plates = {
  scholar: {
    src: plate1,
    alt: "Engraving: a mouse in a russet shawl sits on a stack of old books, holding a scroll marked with the Ethereum diamond; flowering branches frame it, and stupas and a volcano rise in the distance.",
    number: "No. 1",
    plate: "Plate I",
    latin: "Mus scholasticus",
    gloss: "The scholar, bearing a specification",
  },
  reader: {
    src: plate2,
    alt: "Engraving: a mouse in a slate-green cloak bends over an open book of geometric figures on a stone balustrade; beside it a fountain, a brass armillary sphere and a pair of dividers, with a temple and a volcano beyond.",
    number: "No. 2",
    plate: "Plate II",
    latin: "Mus lector",
    gloss: "Reading the specification before the code",
  },
  procession: {
    src: plate3,
    alt: "Engraving: a file of mice in russet cloaks hurries along a vine-hung loggia, carrying stacked books, a bundle of scrolls and bound tomes, one of them in round spectacles; a balustrade and an urn of roses stand to the right, and a terraced temple rises on a hill beyond.",
    number: "No. 3",
    plate: "Plate III",
    latin: "Mures portantes",
    gloss: "Each bears its own book",
  },
  courier: {
    src: plate4,
    alt: "Engraving: a mouse in a madder cloak hurries across a sunlit loggia, a bound book clasped to its chest; arches, a statue and a distant temple on a hill behind.",
    number: "No. 4",
    plate: "Plate IV",
    latin: "Mus cursor",
    gloss: "Away on an errand; the chapter follows",
  },
  student: {
    src: plate5,
    alt: "Engraving: a mouse in a madder cloak studies an open book of diagrams on a mossy stone ledge beside a brass armillary sphere; a garden of lilies and a domed pavilion lead to a temple on a misty hill.",
    number: "No. 5",
    plate: "Plate V",
    latin: "Mus perseverans",
    gloss: "The long study ahead",
  },
} satisfies Record<string, PlateData>;

/** Cut-out engravings set on the paper. Decorative only, so they carry no text alternative. */
export const ornaments = { arcade, crest, fountain, pillar, urn };
