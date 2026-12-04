/**
 * The Bitcoin Podcast's Spotify Wrapped for Creators cards, shown on the sponsor page.
 * Images live in public/sponsors/wrapped-2026/. Each alt text carries the full stat,
 * so screen readers and search engines get the same numbers the picture shows.
 */
export interface WrappedSlide {
  src: string;
  width: number;
  height: number;
  /** The headline figure, shown under the image. */
  stat: string;
  /** What the figure means, shown under the stat. */
  label: string;
  alt: string;
}

export const WRAPPED_YEAR = 2026;

const dir = "/sponsors/wrapped-2026";

export const WRAPPED_SLIDES: WrappedSlide[] = [
  {
    src: `${dir}/new-audience-178.webp`,
    width: 1600,
    height: 857,
    stat: "+178%",
    label: "new audience on Spotify, compared with last year",
    alt: "Spotify Wrapped 2026 card: +178% increase in new audience from last year.",
  },
  {
    src: `${dir}/audience-63.webp`,
    width: 1600,
    height: 995,
    stat: "+63%",
    label: "total audience on Spotify, compared with last year",
    alt: "Spotify Wrapped 2026 card: +63% increase in audience from last year.",
  },
  {
    src: `${dir}/listening-time-71.webp`,
    width: 1600,
    height: 754,
    stat: "+71%",
    label: "more time spent listening and watching, compared with last year",
    alt: "Spotify Wrapped 2026 card: +71% increase in total consumption time from last year.",
  },
  {
    src: `${dir}/new-followers-29.webp`,
    width: 1600,
    height: 952,
    stat: "+29%",
    label: "new followers on Spotify, compared with last year",
    alt: "Spotify Wrapped 2026 card: +29% increase in new followers from last year.",
  },
  {
    src: `${dir}/growth-spurt-2026.webp`,
    width: 1600,
    height: 1033,
    stat: "Growth Spurt 2026",
    label: "The Bitcoin Podcast grew faster than 88% of shows on Spotify",
    alt: "Spotify Wrapped 2026 award: Growth Spurt 2026, The Bitcoin Podcast. Your show's growth outpaced 88% of other shows.",
  },
  {
    src: `${dir}/longform-fave-2026.webp`,
    width: 1600,
    height: 1118,
    stat: "Longform Fave 2026",
    label: "Fans listened for longer than they did to 81% of shows",
    alt: "Spotify Wrapped 2026 award: Longform Fave 2026, The Bitcoin Podcast. Fans tuned in to your show for longer than 81% of other shows.",
  },
  {
    src: `${dir}/top-30-video.webp`,
    width: 1080,
    height: 1080,
    stat: "Top 30%",
    label: "of video podcasts on Spotify",
    alt: "Spotify Wrapped 2026 card with The Bitcoin Podcast logo: My show was in the top 30% of videos on Spotify.",
  },
  {
    src: `${dir}/accolades-2026.webp`,
    width: 1080,
    height: 1080,
    stat: "Three awards",
    label: "Longform Fave, Hot Topic and Growth Spurt, all in 2026",
    alt: "The Bitcoin Podcast 2026 Wrapped Accolades from Spotify for Creators: Longform Fave 2026, Hot Topic 2026 and Growth Spurt 2026.",
  },
  {
    src: `${dir}/top-countries.webp`,
    width: 1080,
    height: 1080,
    stat: "Listened to worldwide",
    label: "Top countries: United States, Germany, United Kingdom, Australia and Canada",
    alt: "The Bitcoin Podcast's top countries on Spotify in 2026: 1 United States, 2 Germany, 3 United Kingdom, 4 Australia, 5 Canada.",
  },
];
