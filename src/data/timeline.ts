// Career timeline data, shown in the timeline section of the home page
// (src/components/CareerTimeline.astro).
// Dates are 'YYYY-MM'. Leave `end` out for something still ongoing.

export interface Span {
  start: string;
  end?: string;
}

export interface Item {
  name: string;
  /** Label drawn on the chart; defaults to name. */
  short?: string;
  detail?: string;
  spans: Span[];
}

export interface Group {
  id: 'industry' | 'research' | 'education' | 'community' | 'location';
  title: string;
  items: Item[];
}

export const groups: Group[] = [
  {
    id: 'industry',
    title: 'Industry',
    items: [
      { name: 'General Motors', short: 'GM', detail: 'Senior Manager, AI/ML Engineering, ScenarioKit', spans: [{ start: '2026-01' }] },
      { name: 'Cruise', detail: 'Staff Software Engineer to Senior Staff Technical Lead Manager', spans: [{ start: '2022-08', end: '2026-01' }] },
      { name: 'Amazon Web Services', short: 'AWS', detail: 'Senior Software Engineer', spans: [{ start: '2018-11', end: '2022-08' }] },
      { name: 'Google', detail: 'Senior Software Engineer', spans: [{ start: '2017-01', end: '2018-11' }] },
      { name: 'X, the moonshot factory', short: 'X', detail: 'Software Engineer & Roboticist', spans: [{ start: '2014-08', end: '2016-09' }] },
      { name: 'GOSTAI', short: 'Gostai', detail: 'Part-time R&D Engineer', spans: [{ start: '2007-02', end: '2007-12' }] },
    ],
  },
  {
    id: 'research',
    title: 'Research',
    items: [
      { name: 'AIST, JRL', short: 'AIST', detail: 'Research Assistant, then JSPS Postdoctoral Researcher', spans: [{ start: '2009-03', end: '2009-08' }, { start: '2012-11', end: '2014-06' }] },
      { name: 'LAAS-CNRS, Gepetto team', short: 'LAAS-CNRS', detail: 'PhD Candidate', spans: [{ start: '2009-10', end: '2012-10' }] },
      { name: 'iLab, USC', short: 'iLab', detail: 'Visiting Research Assistant', spans: [{ start: '2008-02', end: '2008-08' }] },
      { name: 'LRDE', detail: 'Student researcher', spans: [{ start: '2006-01', end: '2008-01' }] },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    items: [
      { name: 'INP Toulouse', detail: 'PhD in Robotics', spans: [{ start: '2009-10', end: '2012-10' }] },
      { name: 'MPRI, Université Paris Diderot', short: 'MPRI', detail: 'Master', spans: [{ start: '2008-09', end: '2009-08' }] },
      { name: 'EPITA', detail: 'Master in Computer Science', spans: [{ start: '2002-09', end: '2008-08' }] },
    ],
  },
  {
    id: 'community',
    title: 'Non-profit',
    items: [
      { name: 'ATMPJ', detail: 'Member, Japanese culture and exchange in Toulouse', spans: [{ start: '2010-09', end: '2012-10' }] },
      { name: 'Games Creators Network', short: 'Games Creators Network', detail: 'President', spans: [{ start: '2001-01', end: '2007-12' }] },
    ],
  },
  {
    id: 'location',
    title: 'Based in',
    items: [
      { name: 'United States', short: 'US', detail: 'Los Angeles, then San Francisco Bay Area', spans: [{ start: '2008-02', end: '2008-08' }, { start: '2017-01' }] },
      { name: 'Japan', detail: 'Tsukuba, then Tokyo', spans: [{ start: '2009-03', end: '2009-08' }, { start: '2012-11', end: '2016-09' }] },
      { name: 'France', detail: 'Paris, then Toulouse', spans: [{ start: '2001-01', end: '2008-02' }, { start: '2008-09', end: '2009-03' }, { start: '2009-09', end: '2012-11' }] },
    ],
  },
];
