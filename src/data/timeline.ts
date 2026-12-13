// Career timeline data, shown in the timeline section of the home page
// (src/components/CareerTimeline.astro).
// Dates are 'YYYY-MM'. Leave `end` out for something still ongoing.
// `fr` holds the French text for the French home page (/fr/); a missing
// field falls back to the English one.

export interface Span {
  start: string;
  end?: string;
}

export interface Item {
  name: string;
  /** Label drawn on the chart; defaults to name. */
  short?: string;
  detail?: string;
  fr?: { name?: string; short?: string; detail?: string };
  spans: Span[];
}

export interface Group {
  id: 'industry' | 'research' | 'education' | 'community' | 'location';
  title: string;
  titleFr: string;
  items: Item[];
}

export const groups: Group[] = [
  {
    id: 'industry',
    title: 'Industry', titleFr: 'Industrie',
    items: [
      { name: 'General Motors', short: 'GM', detail: 'Senior Manager, AI/ML Engineering, ScenarioKit', spans: [{ start: '2026-01' }] },
      { name: 'Cruise', detail: 'Staff Software Engineer to Senior Staff Technical Lead Manager', fr: { detail: 'Staff Software Engineer, puis Senior Staff Technical Lead Manager' }, spans: [{ start: '2022-08', end: '2026-01' }] },
      { name: 'Amazon Web Services', short: 'AWS', detail: 'Senior Software Engineer', spans: [{ start: '2018-11', end: '2022-08' }] },
      { name: 'Google', detail: 'Senior Software Engineer', spans: [{ start: '2017-01', end: '2018-11' }] },
      { name: 'X, the moonshot factory', short: 'X', detail: 'Software Engineer & Roboticist', spans: [{ start: '2014-08', end: '2016-09' }] },
      { name: 'GOSTAI', short: 'Gostai', detail: 'Part-time R&D Engineer', fr: { detail: 'Ingénieur R&D à temps partiel' }, spans: [{ start: '2007-02', end: '2007-12' }] },
    ],
  },
  {
    id: 'research',
    title: 'Research', titleFr: 'Recherche',
    items: [
      { name: 'AIST, JRL', short: 'AIST', detail: 'Research Assistant, then JSPS Postdoctoral Researcher', fr: { detail: 'Assistant de recherche, puis chercheur postdoctoral JSPS' }, spans: [{ start: '2009-03', end: '2009-08' }, { start: '2012-11', end: '2014-06' }] },
      { name: 'LAAS-CNRS, Gepetto team', short: 'LAAS-CNRS', detail: 'PhD Candidate', fr: { name: 'LAAS-CNRS, équipe Gepetto', detail: 'Doctorant' }, spans: [{ start: '2009-10', end: '2012-10' }] },
      { name: 'iLab, USC', short: 'iLab', detail: 'Visiting Research Assistant', fr: { detail: 'Assistant de recherche invité' }, spans: [{ start: '2008-02', end: '2008-08' }] },
      { name: 'LRDE', detail: 'Student researcher', fr: { detail: 'Étudiant chercheur' }, spans: [{ start: '2006-01', end: '2008-01' }] },
    ],
  },
  {
    id: 'education',
    title: 'Education', titleFr: 'Formation',
    items: [
      { name: 'INP Toulouse', detail: 'PhD in Robotics', fr: { detail: 'Doctorat en robotique' }, spans: [{ start: '2009-10', end: '2012-10' }] },
      { name: 'MPRI, Université Paris Diderot', short: 'MPRI', detail: 'Master', fr: { detail: 'Master' }, spans: [{ start: '2008-09', end: '2009-08' }] },
      { name: 'EPITA', detail: 'Master in Computer Science', fr: { detail: "Diplôme d'ingénieur en informatique" }, spans: [{ start: '2002-09', end: '2008-08' }] },
    ],
  },
  {
    id: 'community',
    title: 'Non-profit', titleFr: 'Associatif',
    items: [
      { name: 'ATMPJ', detail: 'Member, Japanese culture and exchange in Toulouse', fr: { detail: 'Membre, culture japonaise et échanges à Toulouse' }, spans: [{ start: '2010-09', end: '2012-10' }] },
      { name: 'Games Creators Network', short: 'Games Creators Network', detail: 'President', fr: { detail: 'Président' }, spans: [{ start: '2001-01', end: '2007-12' }] },
    ],
  },
  {
    id: 'location',
    title: 'Based in', titleFr: 'Pays',
    items: [
      { name: 'United States', short: 'US', detail: 'Los Angeles, then San Francisco Bay Area', fr: { name: 'États-Unis', short: 'É.-U.', detail: 'Los Angeles, puis baie de San Francisco' }, spans: [{ start: '2008-02', end: '2008-08' }, { start: '2017-01' }] },
      { name: 'Japan', detail: 'Tsukuba, then Tokyo', fr: { name: 'Japon', detail: 'Tsukuba, puis Tokyo' }, spans: [{ start: '2009-03', end: '2009-08' }, { start: '2012-11', end: '2016-09' }] },
      { name: 'France', detail: 'Paris, then Toulouse', fr: { detail: 'Paris, puis Toulouse' }, spans: [{ start: '2001-01', end: '2008-02' }, { start: '2008-09', end: '2009-03' }, { start: '2009-09', end: '2012-11' }] },
    ],
  },
];
