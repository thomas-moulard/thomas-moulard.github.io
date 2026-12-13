// Selected papers, shown above the full publication list on the home page.
// The three most cited on Google Scholar (December 2026), plus RobOptim:
// https://scholar.google.com/citations?user=HDaEXIMAAAAJ

export interface FeaturedPaper {
  title: string;
  authors: string;
  venue: string;
  year: number;
  links: { label: string; href: string }[];
}

export const featuredPapers: FeaturedPaper[] = [
  {
    title: 'Real-time replanning using 3D environment for humanoid robot',
    authors: 'L. Baudouin, N. Perrin, T. Moulard, F. Lamiraux, O. Stasse, E. Yoshida',
    venue: 'Humanoids',
    year: 2011,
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
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/IROS.2013.6697040' },
      { label: 'PDF', href: 'https://staff.aist.go.jp/e.yoshida/papers/MittendorferIROS2013.pdf' },
    ],
  },
  {
    title: 'RobOptim: an optimization framework for robotics',
    authors: 'T. Moulard, F. Lamiraux, K. Bouyarmane, E. Yoshida',
    venue: 'Robomec',
    year: 2013,
    links: [
      { label: 'HAL', href: 'https://hal.science/hal-00802083' },
      { label: 'PDF', href: 'https://hal.science/hal-00802083/document' },
      { label: 'Code', href: 'https://github.com/roboptim' },
    ],
  },
];
