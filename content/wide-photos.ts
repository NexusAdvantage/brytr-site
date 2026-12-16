/* WIDE SLOTS GET WIDE PHOTOGRAPHS.
 *
 * "The image looks good in some spots, and in some spots it is blurred and looks bad." Same file,
 * two results, and the reason is the slot rather than the photograph. A 3/4 portrait frame is
 * sharp in a portrait card. Put the same frame in a full width hero (1440 x 702) or a photo band
 * (1376 x 590 or 774) and object-cover has to crop it to a thin horizontal strip and then stretch
 * that strip to fill the slot. Measured across every route on 2 Dec 2026, those slots were drawing
 * 1.0 to 1.35 screen pixels per source pixel at 1x, so 2x to 2.7x upscaled on any retina screen.
 * That is the blur.
 *
 * This file is the fix, in one place. Every component that renders a wide slot (SiteHero, PhotoBand
 * and the service page quote band) passes its source through `wide()`. A portrait or undersized
 * source gets the closest landscape frame of the same subject, 1948px wide or more. Anything not
 * listed passes through untouched, and the portrait files keep their place in the portrait cards
 * where they already look right.
 *
 * Adding a photograph to a hero or band: if it is portrait, or under about 1800px wide, add a row
 * here or pick a landscape frame instead. Nothing in the build checks this. */

type Wide = { src: string; alt: string };

const MAP: Record<string, Wide> = {
  "/img/crew-portrait.jpg": {
    src: "/img/install-day-pavilion.jpg",
    alt: "A ladder against a poolside pavilion at an Omaha home at dusk, the run being fixed along the beam",
  },
  "/img/crew-roof-fascia.jpg": {
    src: "/img/install-day-pavilion.jpg",
    alt: "A ladder against a poolside pavilion at an Omaha home at dusk, the run being fixed along the beam",
  },
  "/img/detail-gable-miter.jpg": {
    src: "/img/home-brick-gables-gold.jpg",
    alt: "A brick Omaha home with several gables all lit warm, the entry glowing behind the glass",
  },
  "/img/day-brick-gable.jpg": {
    src: "/img/home-porch-flag.jpg",
    alt: "A gray Omaha two-story at blue hour with warm downlights over the porch and a flag by the door",
  },
  "/img/day-stone-gable.jpg": {
    src: "/img/home-prairie-twilight.jpg",
    alt: "A stucco and stone prairie-style Omaha home at twilight with warm white under the eaves",
  },
  "/img/home-stone-siding.jpg": {
    src: "/img/home-prairie-twilight.jpg",
    alt: "A stucco and stone prairie-style Omaha home at twilight with warm white under the eaves",
  },
  "/img/christmas-brick-gable.jpg": {
    src: "/img/christmas-brick-two-storey.jpg",
    alt: "A large brick Omaha two-story in alternating red and green with uplights on the planting beds",
  },
  "/img/christmas-wreaths-nets.jpg": {
    src: "/img/christmas-brick-two-storey.jpg",
    alt: "A large brick Omaha two-story in alternating red and green with uplights on the planting beds",
  },
  "/img/christmas-entry-shrubs.jpg": {
    src: "/img/seq-red-green.jpg",
    alt: "A brick and cedar Omaha ranch with the roofline alternating red and green",
  },
  "/img/halloween-orange-purple.jpg": {
    src: "/img/scene-halloween.jpg",
    alt: "An Omaha home washed violet for Halloween with pumpkins on the steps",
  },
  "/img/fourth-rake-lines.jpg": {
    src: "/img/gameday-ranch-wide.jpg",
    alt: "A long Omaha ranch at dusk in red, white and blue along a curved drive",
  },
  "/img/gameday-red-full.jpg": {
    src: "/img/seq-gameday.jpg",
    alt: "A brick and cedar Omaha ranch washed red across the whole elevation with white left at the roof peaks",
  },
  "/img/winter-red-blue-snow.jpg": {
    src: "/img/winter-snow-dusk.jpg",
    alt: "A modern Omaha home at dusk above a snow-covered driveway with a warm run along the roofline",
  },
  "/img/g-pool-firebowl.jpg": {
    src: "/img/patio-pergola.jpg",
    alt: "A pool deck, seat wall and pergola at an Omaha home at dusk, the wall caps and pergola beam lit warm and two fire bowls going",
  },
  "/img/hardscape-seatwall.jpg": {
    src: "/img/patio-pergola.jpg",
    alt: "A pool deck, seat wall and pergola at an Omaha home at dusk, the wall caps and pergola beam lit warm and two fire bowls going",
  },
  "/img/hardscape.jpg": {
    src: "/img/patio-pergola.jpg",
    alt: "A pool deck, seat wall and pergola at an Omaha home at dusk, the wall caps and pergola beam lit warm and two fire bowls going",
  },
  "/img/g-pool-pergola.jpg": {
    src: "/img/deck-ranch-warm.jpg",
    alt: "A long Omaha ranch at night with warm white along the roofline and a lit deck and pergola at one end",
  },
  "/img/patio-timber-stone.jpg": {
    src: "/img/deck-ranch-warm.jpg",
    alt: "A long Omaha ranch at night with warm white along the roofline and a lit deck and pergola at one end",
  },
  "/img/pool-pergola-dusk.jpg": {
    src: "/img/scene-warm-white.jpg",
    alt: "An Omaha home, pergola and pool deck on everyday warm white at dusk",
  },
  "/img/pool-rear-warm.jpg": {
    src: "/img/scene-warm-white.jpg",
    alt: "An Omaha home, pergola and pool deck on everyday warm white at dusk",
  },
  "/img/home-shake-brick-dusk.jpg": {
    src: "/img/home-porch-flag.jpg",
    alt: "A gray Omaha two-story at blue hour with warm downlights over the porch and a flag by the door",
  },
  "/img/home-craftsman-porch.jpg": {
    src: "/img/home-porch-flag.jpg",
    alt: "A gray Omaha two-story at blue hour with warm downlights over the porch and a flag by the door",
  },
};

/** The source a wide slot should render. Unlisted sources come back unchanged. */
export function wide(src: string, alt: string): Wide {
  return MAP[src] ?? { src, alt };
}
