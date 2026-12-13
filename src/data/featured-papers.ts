// Most cited papers, shown above the full publication list on the home page.
// Citation counts come from Google Scholar and go stale: refresh the numbers
// and CITATIONS_AS_OF together.
// https://scholar.google.com/citations?user=HDaEXIMAAAAJ
export const CITATIONS_AS_OF = '2026-12-13';

export interface FeaturedPaper {
  title: string;
  authors: string;
  venue: string;
  year: number;
  citations: number;
  links: { label: string; href: string }[];
}

export const featuredPapers: FeaturedPaper[] = [
  {
    title: 'Real-time replanning using 3D environment for humanoid robot',
    authors: 'L. Baudouin, N. Perrin, T. Moulard, F. Lamiraux, O. Stasse, E. Yoshida',
    venue: 'Humanoids',
    year: 2011,
    citations: 73,
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/Humanoids.2011.6100844' },
      { label: 'PDF', href: 'https://hal.science/hal-00601300/document' },
    ],
  },
  {
    title: 'Real-time smooth task transitions for hierarchical inverse kinematics',
    authors: 'G. Jarquín, A. Escande, G. Arechavaleta, T. Moulard, E. Yoshida, V. Parra-Vega',
    venue: 'Humanoids',
    year: 2013,
    citations: 31,
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/HUMANOIDS.2013.7030024' },
      { label: 'PDF', href: 'https://staff.aist.go.jp/e.yoshida/papers/Jarquin_smoothSwaps_humanoids2013.pdf' },
    ],
  },
  {
    title: 'A general tactile approach for grasping unknown objects with a humanoid robot',
    authors: 'P. Mittendorfer, E. Yoshida, T. Moulard, G. Cheng',
    venue: 'IROS',
    year: 2013,
    citations: 23,
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/IROS.2013.6697040' },
      { label: 'PDF', href: 'https://staff.aist.go.jp/e.yoshida/papers/MittendorferIROS2013.pdf' },
    ],
  },
];
