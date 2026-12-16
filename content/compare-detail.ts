/* PER-COMPARISON DETAIL — the fields that keep nine comparison pages from being one table
 * with the name swapped.
 *
 * content/compares.ts already holds what differs by argument: the verdict, where each side
 * wins, the cost tiers, and the neutral / labor flags. This file holds the photograph
 * and the two suggested next comparisons for each page.
 *
 * The "what we do not know" lists were removed 28 Oct 2026 along with every spec claim about
 * brands Brytr does not carry. See the note at the top of content/compares.ts.
 *
 * PHOTOGRAPHS. Every shot on these pages is a Brytr install, and the footnote on every one
 * of them says that the other system is not pictured. Photographing our own work and
 * captioning it as the competitor's, or theirs as ours, is the one thing a comparison page
 * must not do — so it does not happen, and the absence is stated rather than papered over.
 * Some of these shots also appear on a service or systems page; the alternative was no
 * photograph at all, which is worse.
 */

export type CompareDetail = {
  photo: string;
  photoAlt: string;
  objectPosition?: string;
  /** two chosen next comparisons, not the other eight */
  alsoSee: string[];
};

export const compareDetail: Record<string, CompareDetail> = {
  "haven-vs-jellyfish-lighting": {
    photo: "/img/home-brick-gables-gold.jpg",
    photoAlt: "A brick Omaha home with several gables all lit warm, the entry glowing behind the glass",
    objectPosition: "50% 52%",
    alsoSee: ["haven-vs-gemstone-lights", "jellyfish-vs-gemstone-lights"],
  },

  "haven-vs-gemstone-lights": {
    photo: "/img/scene-amber-cyan.jpg",
    photoAlt: "A brick Omaha home with the gable run in amber and the lower run in cyan",
    objectPosition: "50% 45%",
    alsoSee: ["jellyfish-vs-gemstone-lights", "haven-vs-trimlight"],
  },

  "haven-vs-trimlight": {
    photo: "/img/christmas-brick-two-storey.jpg",
    photoAlt:
      "A large brick Omaha two-story in alternating red and green with uplights on the planting beds",
    objectPosition: "50% 50%",
    alsoSee: ["haven-vs-gemstone-lights", "haven-vs-everlights"],
  },

  "haven-vs-oelo": {
    photo: "/img/home-wide-ranch.jpg",
    photoAlt:
      "A wide low Omaha ranch at night with warm white holding a straight line the full length of the roof",
    objectPosition: "50% 55%",
    alsoSee: ["haven-vs-gemstone-lights", "haven-vs-minleon-rainmin"],
  },

  "haven-vs-govee": {
    photo: "/img/seq-gameday.jpg",
    photoAlt: "A brick and cedar Omaha ranch washed red across the whole elevation with white left at the roof peaks",
    objectPosition: "50% 45%",
    alsoSee: ["haven-vs-jellyfish-lighting", "jellyfish-vs-gemstone-lights"],
  },

  "haven-vs-minleon-rainmin": {
    photo: "/img/scene-red-blue-halves.jpg",
    photoAlt: "An Omaha two-story with the left half of the elevation in red and the right half in blue",
    objectPosition: "50% 48%",
    alsoSee: ["haven-vs-oelo", "haven-vs-everlights"],
  },


  "haven-vs-everlights": {
    photo: "/img/christmas-red-green-gables.jpg",
    photoAlt: "Alternating red and green along every gable and eave of a brick Omaha home",
    objectPosition: "50% 50%",
    alsoSee: ["haven-vs-trimlight", "haven-vs-gemstone-lights"],
  },

  "jellyfish-vs-gemstone-lights": {
    photo: "/img/scene-white-red-entry.jpg",
    photoAlt:
      "A wide Omaha ranch in cool white with only the entry alcove washed red",
    objectPosition: "50% 45%",
    alsoSee: ["haven-vs-jellyfish-lighting", "haven-vs-gemstone-lights"],
  },
};

export const detailForCompare = (slug: string) => compareDetail[slug];
