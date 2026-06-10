// ── PORTFOLIO DATA ─────────────────────────────────────────
// Edit this file to update all content across the portfolio.

export const personal = {
  name:       'Ashok',
  surname:    'Jayaraj',
  initials:   'AJ',
  role:       'Software Developer · CSE Student · Builder',
  tagline:    'Full Stack Developer · UI/UX · Hackathon Champion',
  email:      'ashokj.23cse@kongu.edu',
  phone:      '+91 93456 67718',
  github:     'https://github.com/ASHOKJ1952006',
  linkedin:   'www.linkedin.com/in/ashok-jayaraj123',
  portfolio:  'https://ashokk-six.vercel.app',
  location:   'Tamil Nadu, India',
  cgpa:       '7.8',
  // Replace with your actual photo path after adding it to src/assets/
  photo:      "/image.jpg", // e.g. '/src/assets/ashok.jpg'
  bio: [
    "Software developer with a strong foundation in C, Java, and modern JavaScript, focused on building reliable, user-centric web applications. Currently pursuing BE in Computer Science & Engineering at Kongu Engineering College, Erode (2023–2027).",
    "Hands-on with React, Node.js, Spring Boot, and both MongoDB & MySQL. Experienced in turning UX wireframes into accessible, production-ready interfaces — collaborating across teams to deliver iterative improvements.",
    "Known for clear communication, problem-solving, and writing maintainable code that balances speed with quality. Passionate about Web Development, UI/UX, and Database Management Systems.",
  ],
  languages: [
    { lang: 'Tamil',   level: 'Native' },
    { lang: 'English', level: 'Proficient' },
    { lang: 'Hindi',   level: 'Readable' },
  ],
  interests: ['Web Development', 'UI/UX Design', 'Database Management Systems'],
}

export const stats = [
  { value: 4,    suffix: '+', decimals: 0, label: 'Projects Built' },
  { value: 5,    suffix: '+', decimals: 0, label: 'Hackathon Awards' },
  { value: 2,    suffix: '',  decimals: 0, label: 'Certifications' },
  { value: 7.8, suffix: '',  decimals: 1, label: 'CGPA' },
]

export const skills = {
  row1: [
    { name: 'React.js',      hot: true  },
    { name: 'Node.js',       hot: true  },
    { name: 'Spring Boot',   hot: true  },
    { name: 'MongoDB',       hot: false },
    { name: 'MySQL',         hot: false },
    { name: 'Figma',         hot: false },
    { name: 'REST APIs',     hot: true  },
    { name: 'Java',          hot: false },
    { name: 'Python',        hot: false },
    { name: 'C',             hot: false },
    { name: 'Express.js',    hot: false },
    { name: 'Tailwind CSS',  hot: false },
  ],
  row2: [
    { name: 'HTML · CSS',         hot: false },
    { name: 'Core Banking',              hot: true },
    { name: 'Bootstrap',          hot: false },
    { name: 'Adobe Illustrator',  hot: false },
    { name: 'Canva',              hot: false },
    { name: 'Fintech',              hot: true },
    { name: 'Problem Solving',    hot: true  },
    { name: 'Design Thinking',    hot: true  },
    { name: 'Git',                hot: false },
    { name: 'MERN Stack',         hot: true  },
    { name: 'Java Full-Stack',    hot: false },
    
    { name: 'UI/UX Design',       hot: true  },
  ],
}

export const experience = [
  {
    company: 'V Thangavel & Sons Pvt Ltd',
    role:    'Front-end Developer & Designer — Young India Chatcop',
    period:  'Project',
    points: [
      'Designed and developed responsive, user-friendly website interfaces using HTML, CSS, JavaScript, and modern frontend frameworks.',
      'Ensured cross-browser compatibility and mobile responsiveness for optimal user experience.',
    ],
  },
  {
    company: 'CubeAI Solutions',
    role:    'Full Stack Developer',
    period:  'Dec-25 To Feb-26',
    points: [
      'Developing Linsta — a hybrid social media and event platform for event discovery, promotion, and registration.',
      'Implementing core features: authentication, event management, user engagement, and notifications with scalable architecture.',
    ],
  },
  {
  company: 'ThoughtsCrest Software Solutions',
  role:    'Intern Associate Consultant',
  period:  'May-26 To Apr-27',
  points: [
    'Contributing to the development of fintech and banking applications, focusing on secure transaction processing, customer-centric digital solutions, and financial workflows.',
    'Assisting in the design, testing, and implementation of banking software features while ensuring reliability, performance, and compliance with industry standards.',
  ],
}
]

export const projects = [
  {
    number:  '01',
    name:    'Grocery Delivery Website',
    period:  'May 2025',
    status:  'Live',
    desc:    'Full-stack grocery delivery app with product browse, cart, and checkout. Implemented responsive UI and order flow using React hooks and REST APIs for product/catalog management.',
    tech:    ['MongoDB', 'Express', 'React.js', 'Node.js'],
    link:    'https://github.com/ASHOKJ1952006/Grocessory-delivery-website',
    // ✏️  Replace these 4 URLs with your own screenshots (add to src/assets/ and use import paths)
    images: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
      'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&q=80',
      'https://images.unsplash.com/photo-1553546895-531931aa1aa8?w=800&q=80',
      'https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=800&q=80',
    ],
  },
  {
    number:  '02',
    name:    'E-Learning Platform',
    period:  'Nov 2025',
    status:  'In Dev',
    desc:    'Full-stack LMS with authentication, course management, progress tracking, and recommendations. Integrated forums, study groups, mentorship booking, job board, and chatbot assistant.',
    tech:    ['MongoDB', 'Express', 'React.js', 'Node.js'],
    link:    'https://github.com/ASHOKJ1952006/windsurf',
    images: [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
      'https://images.unsplash.com/photo-1581726707445-75cbe4efc586?w=800&q=80',
      'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&q=80',
    ],
  },
  {
    number:  '03',
    name:    'KEC Student Portal',
    period:  'Feb 2025',
    status:  'Design',
    desc:    'Designed portal UI in Figma covering fees, materials, and timetable flows. Produced a complete component library and user flows to guide full implementation.',
    tech:    ['UI/UX', 'Figma', 'Component Library'],
    link:    null,
    images: [
      'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=800&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
      'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    ],
  },
  {
    number:  '04',
    name:    'Seva Track — Civic Complaint',
    period:  'Sep 2025',
    status:  'Live',
    desc:    'Bilingual citizen portal (Hindi/English) with role-based dashboards (Ward/Dept/Field/Admin), issue reporting, photo upload, location tagging, live stats, and real-time notifications.',
    tech:    ['React', 'Tailwind CSS', 'React Router'],
    link:    'https://github.com/Bharani-dharan-k/civic-main',
    images: [
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
    ],
  },
]

export const education = [
  {
    icon:    '🎓',
    degree:  'BE · Computer Science & Engineering',
    school:  'Kongu Engineering College, Erode',
    detail:  '2023 — 2027 · ',
    grade:   'CGPA: 7.8',
  },
  {
    icon:    '📚',
    degree:  'Higher Secondary Education',
    school:  'Bharani Park Matric Hr Sec School, Karur',
    detail:  'Completed May 2023 · State Board',
    grade:   'Percentage: 83.3%',
  },
]

export const achievements = [
  { place: '1st',  badge: 'g', badgeText: 'Gold · 1st Prize',  event: 'CSD Hackathon — HACKNOVATE 26' },
  { place: '1st',  badge: 'g', badgeText: 'Gold · 1st Prize',  event: 'Coding Event & Tech Quiz — CodeAdapt 25' },
  { place: '2nd',  badge: 's', badgeText: 'Silver · 2nd Prize', event: 'CSD Hackathon — HACKNOVATE 25' },
  { place: '2nd',  badge: 's', badgeText: 'Silver · 2nd Prize', event: 'CSE Hackathon — ALGORNEA 25' },
  { place: 'SIH',  badge: 'b', badgeText: 'Pre-Finalist',       event: 'Smart India Hackathon — Top 50 at College Level' },
  { place: 'AI',   badge: 'b', badgeText: 'Participant',         event: 'AI Hackathon — BYTS & Nunnar Labs' },
]

export const certifications = [
  {
    icon:  '☕',
    name:  'Java SE 17 Developer',
    org:   'Oracle · Official Certification',
    date:  'May 20, 2025',
  },
  {
    icon:  '🍃',
    name:  'MongoDB Associate Developer',
    org:   'MongoDB University · Official Certification',
    date:  'April 28, 2025',
  },
]
