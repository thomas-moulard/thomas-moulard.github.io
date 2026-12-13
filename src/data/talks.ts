// Talks shown on /talks/, newest first. Only list recordings and slides that
// are published by the event or by Thomas; don't guess.
export interface Talk {
  title: string;
  event: string;
  /** ISO date (YYYY-MM or YYYY-MM-DD) for the <time> element. */
  date: string;
  /** Date as shown to readers. */
  when: string;
  summary: string;
  /** Set when the talk was not given in English. */
  language?: string;
  /** Vimeo recording: video id and privacy hash (the h= value of the player URL). */
  vimeo?: { id: string; hash?: string };
  /** SlideShare deck: page URL, embed key and thumbnail. */
  slides?: { url: string; key: string; thumbnail: string };
  links?: { label: string; href: string }[];
}

export const talks: Talk[] = [
  {
    title: 'Raising the Bar on Robotics Code Quality',
    event: 'ROS Quality Assurance Working Group',
    date: '2019-08-01',
    when: 'August 2019',
    summary:
      'Tools for teams building critical ROS 2 applications: AddressSanitizer and ThreadSanitizer to find memory and concurrency bugs, Clang thread safety annotations, fuzzing ROS 2, and running these checks in continuous integration.',
    slides: {
      url: 'https://www.slideshare.net/slideshow/raising-the-bar-on-robotics-code-quality/159910393',
      key: 'CQ59YitDW4RDHy',
      thumbnail: 'https://cdn.slidesharecdn.com/ss_thumbnails/ros2qa2019-08-01-190801190537-thumbnail.jpg?width=640&height=640&fit=bounds',
    },
    links: [
      { label: 'Meeting notes', href: 'https://discourse.openrobotics.org/t/august-2019-meeting-notes-and-thomas-moulard-talks-slides-link/10167' },
    ],
  },
  {
    title: 'Developing intelligent robots with AWS RoboMaker',
    event: "O'Reilly Open Source Software Conference (OSCON 2019), Portland, USA",
    date: '2019-07-16',
    when: 'July 16, 2019',
    summary:
      'Robots that need a high level of autonomy are hard and slow to develop, test and deploy. This talk introduces AWS RoboMaker, a cloud robotics service that extends the Robot Operating System (ROS) with cloud services, and shows how it speeds up development.',
    slides: {
      url: 'https://www.slideshare.net/slideshow/developing-intelligent-robots-with-aws-robomaker/156420168',
      key: 'jvuTcNkM2y6UVr',
      thumbnail: 'https://cdn.slidesharecdn.com/ss_thumbnails/developingintelligentrobotswithawsrobomaker-190719080910-thumbnail.jpg?width=640&height=640&fit=bounds',
    },
    links: [
      { label: 'Abstract', href: 'https://conferences.oreilly.com/oscon/oscon-or-2019/public/schedule/detail/79392' },
    ],
  },
  {
    title: 'Is ROS 2 ready for production? A look at ROS 2 reliability, performance and security improvements',
    event: 'Keynote, ROSCon France 2019',
    date: '2019-06',
    when: 'June 2019',
    summary:
      'Where ROS 2 stood in 2019 on reliability, performance and security, based on the work of the AWS RoboMaker team, and what was planned next.',
    language: 'French',
    vimeo: { id: '344262395', hash: 'dea8b10f6b' },
    links: [
      { label: 'Event report', href: 'https://discourse.openrobotics.org/t/roscon-fr-2019-report/9603' },
    ],
  },
];
