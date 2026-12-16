/* PER-CITY PHOTOGRAPHS — eighteen pages, eighteen different shots.
 *
 * The city template is the biggest sameness risk on the site: one file generates eighteen
 * URLs, and before this pass all eighteen opened with no photograph at all and closed on the
 * same drawn ranch elevation.
 *
 * Everything else on a city page comes from real per-city data in content/cities.ts — drive
 * time, tier, actual subdivision names, actual neighboring towns. The one thing that file
 * cannot hold is a picture, so it lives here, one per slug, no shot used twice.
 *
 * THE HONEST PART. Every photograph in the archive was taken on an install in the Omaha
 * metro. We have not photographed a job in Norfolk or Grand Island, so those pages say so
 * in the footnote rather than letting a west-Omaha two-story stand in for a house two hours
 * away. Captioning a metro install as a local one would be the same lie as using stock.
 *
 * Alt text is copied from content/images.ts and content/images.ts's galleryShots, so the
 * description of a shot is the same wherever it appears.
 */

export type CityPhoto = { photo: string; photoAlt: string; objectPosition?: string };

export const cityPhotos: Record<string, CityPhoto> = {
  /* metro */
  omaha: {
    photo: "/img/landscape-tree-beds.jpg",
    photoAlt:
      "A wide Omaha ranch at blue hour, warm white along the roofline and uplights through a bare tree and the planting beds",
    objectPosition: "50% 55%",
  },
  elkhorn: {
    photo: "/img/gameday-red-blue-gables.jpg",
    photoAlt: "A brick Omaha two-story with one gable in red, another in blue and white along the eaves",
    objectPosition: "50% 50%",
  },
  millard: {
    photo: "/img/g-ranch-blue.jpg",
    photoAlt: "An Omaha ranch home in blue with a lit rock garden",
    objectPosition: "50% 48%",
  },
  papillion: {
    photo: "/img/christmas-brick-two-storey.jpg",
    photoAlt: "A large brick Omaha two-story in alternating red and green with uplights on the planting beds",
    objectPosition: "50% 50%",
  },
  "la-vista": {
    photo: "/img/home-brick-gables-gold.jpg",
    photoAlt: "A brick Omaha home with several gables all lit warm, the entry glowing behind the glass",
    objectPosition: "50% 50%",
  },
  bellevue: {
    photo: "/img/home-porch-flag.jpg",
    photoAlt: "A gray Omaha two-story at blue hour with warm downlights over the porch and a flag by the door",
    objectPosition: "50% 50%",
  },
  gretna: {
    photo: "/img/scene-green.jpg",
    photoAlt: "An Omaha ranch home with its roofline in green",
    objectPosition: "50% 50%",
  },
  bennington: {
    photo: "/img/home-ranch-bluehour.jpg",
    photoAlt:
      "A long Omaha ranch at blue hour behind a bare tree, warm white along the whole roofline",
    objectPosition: "50% 55%",
  },
  waterloo: {
    photo: "/img/g-twilight-yard.jpg",
    photoAlt: "An Omaha home at twilight with its lighting just switched on",
    objectPosition: "40% 60%",
  },
  springfield: {
    photo: "/img/scene-warm-white.jpg",
    photoAlt: "An Omaha home, pergola and pool deck on warm white at dusk",
    objectPosition: "50% 55%",
  },
  blair: {
    photo: "/img/hardscape.jpg",
    photoAlt:
      "Hardscape lighting washing a limestone retaining wall and pool deck at an Omaha home",
    objectPosition: "50% 50%",
  },

  /* over the river */
  "council-bluffs": {
    photo: "/img/g-pool-blue.jpg",
    photoAlt: "An Omaha home, pergola and pool deck lit blue at dusk",
    objectPosition: "50% 48%",
  },

  /* outstate */
  lincoln: {
    photo: "/img/home-wide-ranch.jpg",
    photoAlt: "A wide low Omaha ranch at night with warm white holding a straight line the full length of the roof",
    objectPosition: "50% 55%",
  },
  fremont: {
    photo: "/img/scene-husker-red.jpg",
    photoAlt: "An Omaha ranch home with its roofline lit scarlet for a Nebraska game day",
    objectPosition: "50% 50%",
  },
  ashland: {
    photo: "/img/g-pool-pergola.jpg",
    photoAlt:
      "A lit pergola over a pool patio at an Omaha home, the roofline and pergola fascia set to green",
    objectPosition: "50% 45%",
  },
  norfolk: {
    photo: "/img/gameday-ranch-wide.jpg",
    photoAlt: "A long Omaha ranch at dusk in red, white and blue along a curved drive",
    objectPosition: "50% 50%",
  },
  columbus: {
    photo: "/img/g-pool-green.jpg",
    photoAlt: "An Omaha home and pool deck lit green at dusk",
    objectPosition: "50% 45%",
  },
  "grand-island": {
    photo: "/img/g-pool-red.jpg",
    photoAlt: "An Omaha home and pool deck lit red at dusk",
    objectPosition: "50% 45%",
  },
};

export const photoForCity = (slug: string) => cityPhotos[slug];
