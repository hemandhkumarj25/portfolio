// ─────────────────────────────────────────────────────────────
// Edit this file to make the portfolio yours. Everything on the
// page (except the tracker's problem log) is driven from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Hemandhkumar J',
  role: 'Full-Stack Developer',
  status: 'Open to internships & full-time roles',
  // Big hero headline: the highlighted phrase gets the gradient.
  headline: { before: 'Building for the web,', highlight: 'one problem', after: 'at a time.' },
  tagline: 'Full-stack developer working across MERN, Java and SQL. I ship clean, fast interfaces and practise DSA every day. The tracker below is the proof.',
  location: 'City, Country',
  email: 'you@example.com',
  github: 'hemandhkumarj25', // your GitHub username: powers the GitHub activity panel
  linkedin: 'https://www.linkedin.com/in/your-handle',
  resumeUrl: 'resume.pdf', // put resume.pdf inside /public
  about:
    'Computer science student and developer who enjoys turning ideas into products. ' +
    'I work mostly with React and Node.js, care about clean UI, and practise data structures ' +
    'and algorithms daily. This site doubles as my progress log.',
};

export const codingProfiles = [
  { name: 'LeetCode', url: 'https://leetcode.com/your-handle' },
  { name: 'Codeforces', url: 'https://codeforces.com/profile/your-handle' },
  { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/your-handle' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'Netlify', 'Linux'] },
];

export const projects = [
  {
    title: 'E-commerce App',
    description: 'Full-stack MERN store with product catalogue, cart and checkout.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/hemandhkumarj25/ecommerce-app',
    demo: '',
  },
  {
    title: 'Notes App',
    description: 'React app for creating, editing and organising notes.',
    tags: ['React'],
    github: 'https://github.com/hemandhkumarj25/notes-app',
    demo: '',
  },
  {
    title: 'Library Management Database',
    description: 'Relational MySQL schema and queries for managing books, members and loans.',
    tags: ['MySQL', 'SQL'],
    github: 'https://github.com/hemandhkumarj25/Library-Management-Database-System---Project-2',
    demo: '',
  },
  {
    title: 'Student Management System (CLI)',
    description: 'Command-line Java application for registering and managing student records.',
    tags: ['Java'],
    github: 'https://github.com/hemandhkumarj25/Student-Management-System-CLI-Based---Project-1',
    demo: '',
  },
  {
    title: 'Portfolio + Coding Tracker',
    description: 'This site: a portfolio with a built-in DSA tracker, activity heatmap, streaks and GitHub stats.',
    tags: ['React', 'Tailwind', 'Node.js'],
    github: '',
    demo: 'https://hemandhkumarj25.github.io/',
  },
];

export const experience = [
  {
    role: 'Software Engineering Intern',
    org: 'Company Name',
    period: 'May 2026 – Aug 2026',
    points: [
      'Built React dashboards used by the internal support team.',
      'Cut API response times by caching hot queries in Node.js.',
    ],
  },
  {
    role: 'Open Source Contributor',
    org: 'Various projects',
    period: '2025 – Present',
    points: ['Fixed bugs and wrote docs for JavaScript tooling projects.'],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science',
    org: 'University Name',
    period: '2023 – 2027',
    detail: 'Coursework: Data Structures, Algorithms, DBMS, Operating Systems, Networks.',
  },
];
