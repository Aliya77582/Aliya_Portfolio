// Edit this file to change the text and links on your site.

export const profile = {
  name: 'Shaik Aliya',
  firstName: 'Shaik',
  lastName: 'Aliya',
  badge: 'Open to opportunities',
  roles: ['Aspiring Java Developer', 'B.Tech CSE Student', 'Front-End Learner', 'Problem Solver'],
  intro:
    'I build with Core Java, SQL and modern web technologies, and I enjoy turning problems into clean, usable software.',
  location: 'Andhra Pradesh, India',
  email: 'shaikgedeelaaliya071@gmail.com',
  github: 'https://github.com/Aliya77582',
  linkedin: 'https://linkedin.com/in/shaik-aliya-51a1b833',
  // Files live in the public/ folder
  photo: '', // add public/profile.jpg, then set this to 'profile.jpg'
  resume: 'resume.pdf',
  // Optional: paste a Formspree URL (https://formspree.io/f/xxxx) to receive messages
  // directly. While empty, the form opens the visitor's email app.
  formEndpoint: '',
}

export const about = {
  paragraphs: [
    'I am a B.Tech Computer Science and Engineering student at Mohan Babu University, graduating in 2027. I am training in Java Full Stack Development at Tap Academy.',
    'My interests are Core Java, object-oriented design, data structures and algorithms, databases, and responsive front-end development with React.js.',
    'My goal is to join a software development team as a Java developer, contribute to real products and keep learning emerging technologies.',
  ],
  stats: [
    { value: '9.1+', label: 'CGPA' },
    { value: '2027', label: 'Graduation' },
    { value: '2', label: 'Projects' },
  ],
  softSkills: ['Problem Solving', 'Communication', 'Teamwork'],
}

export const education = [
  {
    degree: 'B.Tech, Computer Science and Engineering',
    school: 'Mohan Babu University',
    year: 'Graduating 2027',
    score: 'CGPA: 9.1+',
  },
  {
    degree: 'Intermediate (PUC)',
    school: 'S.V.B Junior College',
    year: '2023',
    score: 'Percentage: 89.6%',
  },
  {
    degree: 'SSC',
    school: 'Vignan English Medium School',
    year: '2021',
    score: 'Marks: 600/600',
  },
]

// icon names are mapped in components/Skills.jsx
export const skills = [
  { name: 'Java', icon: 'java', detail: 'Collections, exceptions, multithreading' },
  { name: 'Object-Oriented Programming', icon: 'oop', detail: 'Classes, inheritance, polymorphism' },
  { name: 'Data Structures and Algorithms', icon: 'dsa', detail: 'Arrays, lists, stacks, queues, sorting' },
  { name: 'HTML5', icon: 'html', detail: 'Semantic page structure' },
  { name: 'CSS3', icon: 'css', detail: 'Responsive layouts and animation' },
  { name: 'JavaScript', icon: 'js', detail: 'Interactive web behaviour' },
  { name: 'React.js', icon: 'react', detail: 'Components and Hooks' },
  { name: 'SQL', icon: 'sql', detail: 'Querying relational data' },
  { name: 'MySQL', icon: 'mysql', detail: 'Relational database' },
  { name: 'Git and GitHub', icon: 'git', detail: 'Version control' },
]

// Leave demo or github as '' and the button shows as not yet available.
export const projects = [
  {
    title: 'AI-Powered Resume Analyzer',
    description:
      'Compares resumes with job descriptions and gives feedback using keyword analysis and skill matching, in a clean, user-friendly interface.',
    tech: ['Keyword Analysis', 'Skill Matching', 'Feedback Generation'], // add your languages/frameworks
    github: 'https://github.com/Aliya77582/-resume-analyzer',
    demo: '',
  },
  {
    title: 'Shopping Cart System',
    description:
      'A Java application to add, update and manage products, quantities and billing, built with Core Java and OOP concepts.',
    tech: ['Java', 'OOP'],
    github: 'https://github.com/Aliya77582/shopping-cart-system-java',
    demo: '',
  },
  {
    title: 'Your Next Project',
    description: 'Placeholder: describe the problem, what you built and the result. Edit this in src/data/portfolio.js.',
    tech: ['Tech 1', 'Tech 2'],
    github: '',
    demo: '',
    placeholder: true, // delete this card, or remove this line once it is real
  },
]

export const certifications = [
  {
    title: 'Java Full Stack',
    issuer: 'Wipro TalentNext',
    period: 'July - October 2026',
    link: 'https://drive.google.com/file/d/1U4ubtQMlq2Q0xMXodDBM_p3K3wncz8Y6/view?usp=sharing',
  },
  {
    title: 'Introduction to Front-End Development',
    issuer: 'Meta (Coursera)',
    period: '2026 · ID: UGAMVQ8S9A3P',
    link: 'https://www.coursera.org/account/accomplishments/verify/UGAMVQ8S9A3P',
  },
  // If you also hold an IBM certificate, remove the // marks and fill it in:
  // { title: 'IBM Front-End Development', issuer: 'IBM', period: 'Year', link: 'verification URL' },
]

export const achievements = [
  { title: '600 / 600 in SSC', text: 'Scored 100% at Vignan English Medium School (2021).' },
  { title: '9.1+ CGPA', text: 'B.Tech CSE at Mohan Babu University.' },
  { title: '89.6% in Intermediate', text: 'S.V.B Junior College (2023).' },
  // Add more: { title: 'Hackathon / Award', text: 'What you did and when.' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

// Builds a correct path to files in public/ on any host
export const asset = (file) => `${import.meta.env.BASE_URL}${file}`
