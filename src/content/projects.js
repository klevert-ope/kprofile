/**
 * @typedef {object} Project
 * @property {string} slug
 * @property {string} name
 * @property {string} status
 * @property {string} summary
 * @property {{label: string, href: string}[]} links
 */

/** @type {Project[]} */
export const projects = [
  {
    slug: "ase7en",
    name: "ASE7EN",
    status: "Pre-production",
    summary:
      "Non-custodial stablecoin payments with programmable accounts and hosted checkout.",
    links: [],
  },
  {
    slug: "use-hls-video-player",
    name: "UseHLSVideoPlayer",
    status: "Open source",
    summary: "Headless HLS playback for React and plain TypeScript.",
    links: [
      {
        label: "Source",
        href: "https://github.com/klevert-ope/Usehlsvideoplayer",
      },
      { label: "npm", href: "https://www.npmjs.com/package/usehlsvideoplayer" },
    ],
  },
  {
    slug: "desktop-runtime",
    name: "Desktop Runtime",
    status: "Open-source prototype",
    summary: "A Rust desktop host that embeds React using the system WebView.",
    links: [
      {
        label: "Source",
        href: "https://github.com/klevert-ope/desktop-runtime",
      },
      {
        label: "Releases",
        href: "https://github.com/klevert-ope/desktop-runtime/releases",
      },
    ],
  },
];
