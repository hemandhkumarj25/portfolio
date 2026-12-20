// ─────────────────────────────────────────────────────────────
// Edit this file to make the portfolio yours. Everything on the
// page (except the tracker's problem log) is driven from here.
// Source: LinkedIn profile export + résumé (Dec 2026).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Hemandh Kumar J',
  role: 'Full Stack Developer',
  status: 'Open to full-stack roles',
  headline: { before: 'Building for the web,', highlight: 'one problem', after: 'at a time.' },
  tagline:
    'Full stack developer building web apps with JavaScript, Node.js, React and SQL. Certified Full Stack Engineer (HCL GUVI). ' +
    'Smart India Hackathon 2019 runner-up. I practise DSA every day, and the tracker below logs it.',
  location: 'Theni, Tamil Nadu, India',
  email: 'hemandhkumarj25@icloud.com',
  github: 'hemandhkumarj25', // your GitHub username: powers the GitHub activity panel
  linkedin: 'https://www.linkedin.com/in/jhemandhkumar/',
  resumeUrl: 'resume.pdf', // put resume.pdf inside /public
  about:
    'Computer Science engineer (B.E., Anna University, 2019), certified in Full Stack AI Development by HCL GUVI. ' +
    'I build across the stack, from ' +
    'MongoDB and MySQL schemas to React interfaces, and lately AI features such as retrieval-augmented chatbots. ' +
    'Interested in web and mobile development, AI and IoT, and cloud and DevOps.',
};

// Add your handles here; entries left as 'your-handle' are hidden.
// Quick facts on the About me card.
export const highlights = [
  { value: 'B.E. CSE', label: 'Anna University, 2019' },
  { value: 'SIH 2019', label: '1st Runner-Up' },
  { value: 'HCL GUVI', label: 'Full Stack AI certified' },
];

export const codingProfiles = [
  { name: 'LeetCode', url: 'https://leetcode.com/your-handle' },
  { name: 'Codeforces', url: 'https://codeforces.com/profile/your-handle' },
  { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/your-handle' },
].filter((p) => !p.url.includes('your-handle'));

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'Java', 'Python', 'C++', 'C', 'PHP', 'SQL'] },
  { group: 'Frontend', items: ['React', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Vite'] },
  { group: 'Backend & Data', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL', 'Oracle XE', 'RAG / LLM APIs'] },
  { group: 'Tools & Platforms', items: ['Git', 'VS Code', 'IntelliJ IDEA', 'PyCharm', 'Android Studio', 'Ubuntu', 'Netlify'] },
];

export const projects = [
  {
    title: 'AI Document Q&A Chatbot',
    description:
      'Retrieval-augmented chatbot: upload documents, ask questions, get answers grounded in them with numbered citations. FAISS or Pinecone vector store, local embeddings.',
    tags: ['Node.js', 'Express', 'AI', 'JavaScript'],
    github: '',
    demo: '',
  },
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
    description: 'Console Java application for adding, viewing and managing student records, persisted to CSV.',
    tags: ['Java'],
    github: 'https://github.com/hemandhkumarj25/Student-Management-System-CLI-Based---Project-1',
    demo: '',
  },
  {
    title: 'Software Robot for Statistical Information',
    description:
      'Web application built in 36 hours for the Ministry of Statistics and Programme Implementation at Smart India Hackathon 2019, Guwahati. Placed 1st runner-up.',
    tags: ['Hackathon', 'Web'],
    github: '',
    demo: '',
  },
  {
    title: 'IoT Online Referendum',
    description: 'Final-year project (2019): IoT-based online referendum using a trusted endorsement system.',
    tags: ['IoT'],
    github: '',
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
    role: 'Intern, PHP Web Development',
    org: 'Nandha InfoTech',
    period: 'May 2018 – Jun 2018 · Coimbatore',
    points: ['Internship programme in PHP web development at a software development company.'],
  },
  {
    role: 'PHP Trainee',
    org: 'iDreams Technologies',
    period: 'Sep 2017 · Chennai',
    points: ['Hands-on training in web and mobile app development.'],
  },
];

export const education = [
  {
    degree: 'B.E. in Computer Science and Engineering',
    org: 'Nadar Saraswathi College of Engineering and Technology (Anna University)',
    period: '2015 – 2019',
    detail: 'Graduated with 79%. President of the FIST Association, CSE Department (2018–19); organised the national-level symposium TECHCORE-17.',
  },
];

export const achievements = [
  {
    award: '1st Runner-Up',
    event: 'Smart India Hackathon 2019',
    detail: 'National hackathon in Guwahati, Assam, held by the Ministry of HRD and AICTE. Built a software robot for statistical information and compilation for the Ministry of Statistics and Programme Implementation in 36 hours.',
    year: '2019',
  },
  {
    award: 'First Prize',
    event: 'DIGI-PRO',
    detail: 'Paper presentation contest conducted by Nadar Saraswathi College of Engineering and Technology, Theni.',
    year: '',
  },
  {
    award: 'Second Prize',
    event: 'INTELLIGENCIA-15',
    detail: 'District-level quiz competition held by CADD Centre, Theni.',
    year: '2015',
  },
];

export const certifications = [
  'HCL GUVI: Certified Full Stack Engineer, Full Stack AI Development programme (Jun – Dec 2026)',
  'Google Udacity Scholar 2018: Front-End Web Developer',
  'GUVI: Computational Thinking, MongoDB',
  'SoloLearn: C++, Java, SQL, Python, PHP, JavaScript, HTML',
];
