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
  "/img/gameday-red-white-split.jpg": {
    src: "/img/gameday-red-blue-gables.jpg",
    alt: "A brick Omaha two-story with one gable in red, another in blue and white along the eaves",
  },
  "/img/christmas-green-red.jpg": {
    src: "/img/christmas-red-green-gables.jpg",
    alt: "Alternating red and green along every gable and eave of a brick Omaha home",
  },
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
    src: "/img/winter-gradient-snow.jpg",
    alt: "An Omaha ranch in snow with the roofline running through a gradient of colors under a moon",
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
  "/img/hardscape-seatwall.jpg": {
    src: "/img/patio-covered-warm.jpg",
    alt: "A covered patio at an Omaha home at night, a warm white run along the underside of the beam over a dining table and seating",
  },
  "/img/patio-timber-stone.jpg": {
    src: "/img/deck-ranch-warm.jpg",
    alt: "A long Omaha ranch at night with warm white along the roofline and a lit deck and pergola at one end",
  },
  "/img/pool-pergola-dusk.jpg": {
    src: "/img/patio-covered-warm.jpg",
    alt: "A covered patio at an Omaha home at night, a warm white run along the underside of the beam over a dining table and seating",
  },
  "/img/pool-rear-warm.jpg": {
    src: "/img/patio-covered-warm.jpg",
    alt: "A covered patio at an Omaha home at night, a warm white run along the underside of the beam over a dining table and seating",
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

/* CAPTIONS FOLLOW THE PHOTOGRAPH, 16 Dec 2026. A band swaps its source here but its caption came
 * from the page, so a swapped band could caption a pool and pergola under a covered patio. When a
 * swap happens the band now takes the caption written for the frame it actually shows. Keyed by
 * the substitute, so every swap above needs a row here; scripts would not catch a missing one,
 * the band just falls back to the page's caption. */
const SUB_CAPTION: Record<string, string> = {
  "/img/christmas-brick-two-storey.jpg": "Red and green on the roofline with the landscape lighting joining in on the same scene.",
  "/img/christmas-red-green-gables.jpg": "Red and green alternating along every gable. Nothing was hung for this and nothing comes down in January.",
  "/img/deck-ranch-warm.jpg": "A long ranch at night, warm white along the roofline and the deck and pergola at the far end on the same system.",
  "/img/gameday-ranch-wide.jpg": "Red, white and blue along a long ranch roofline, every zone set from the same app.",
  "/img/gameday-red-blue-gables.jpg": "One gable red, the next blue, eaves left white. Two team colors held apart because they are on separate zones.",
  "/img/home-brick-gables-gold.jpg": "A complicated roof: more gables means more corners, and corners are where installs fail.",
  "/img/home-porch-flag.jpg": "Warm white at blue hour with downlights over the porch. No occasion, just the everyday setting.",
  "/img/home-prairie-twilight.jpg": "Civil twilight, which is the twenty minutes this product looks best.",
  "/img/install-day-pavilion.jpg": "Mid-install on a poolside pavilion. Anything with a structure to fasten to at both ends will take a run.",
  "/img/patio-covered-warm.jpg": "A warm run along the underside of a covered patio beam, over the table where the evening actually happens.",
  "/img/seq-gameday.jpg": "Scarlet across the whole elevation with white held at the peaks, so the roof still reads as a roof.",
  "/img/seq-red-green.jpg": "Red and green alternating along the roofline. Same fixtures as every other night, one setting changed.",
  "/img/winter-gradient-snow.jpg": "A gradient run across a single roofline in snow. Every point is addressed separately, so the run can fade rather than step.",
  "/img/winter-snow-dusk.jpg": "February, snow on the drive, lights on. Nobody went up a ladder to make this happen.",
};

/** The caption a wide slot should show: the page's own unless the source was swapped. */
export function wideCaption(src: string, caption: string): string {
  const sub = MAP[src];
  return sub ? SUB_CAPTION[sub.src] ?? caption : caption;
}