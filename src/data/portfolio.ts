export const profile = {
  name: 'Rishabh Menasinakayi',
  shortName: 'Rishabh M.',
  description: 'Building at the intersection of software, electrical and computer engineering, and product design.',
  github: 'https://github.com/Rishboy39',
};

export type Project = {
  title: string;
  category: 'Software' | 'Engineering';
  summary: string;
  stack: string[];
  highlight?: string;
  url?: string;
  visual: 'terminal' | 'circuit' | 'race' | 'grid' | 'rocket' | 'web';
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Self-stabilizing robot', category: 'Engineering', visual: 'circuit', featured: true,
    summary: 'A hardware prototype combining sensor inputs, circuitry and Arduino programming to explore closed-loop stabilization.',
    stack: ['Arduino', 'Sensors', 'Circuitry'], highlight: 'In development',
  },
  {
    title: 'Job portal', category: 'Software', visual: 'terminal', featured: true,
    summary: 'A full-stack platform designed to make it easier for young job seekers to discover relevant opportunities.',
    stack: ['Full-stack', 'Web development'], highlight: 'FBLA regional first place',
  },
  {
    title: 'STEM Racing', category: 'Engineering', visual: 'race', featured: true,
    summary: 'Designed a miniature CO₂-powered race car and used airflow simulations to refine its aerodynamics and weight distribution.',
    stack: ['Onshape', 'Ansys', 'CAD'], highlight: 'National championship qualifier',
  },
  {
    title: 'Restaurant website', category: 'Software', visual: 'web', featured: true,
    summary: 'An interactive, responsive website for a vegetarian restaurant, built around clear navigation and an accessible menu experience.',
    stack: ['React', 'JavaScript', 'CSS'], highlight: 'TSA state first place',
  },
  {
    title: 'American Rocketry Challenge', category: 'Engineering', visual: 'rocket',
    summary: 'Designed and tested a competition rocket, simulated flight trajectory, and engineered a payload chamber to protect a fragile egg.',
    stack: ['CAD', 'OpenRocket', 'Prototyping'],
  },
  {
    title: 'Space Hack AI', category: 'Engineering', visual: 'grid',
    summary: 'A team hackathon project exploring how a linear regression model could predict condensation risk in spacecraft.',
    stack: ['Python', 'Machine learning'], url: 'https://github.com/Rishboy39/EMP-Hackfest-2024',
  },
  {
    title: 'Menu Master', category: 'Software', visual: 'terminal',
    summary: 'A hackathon chatbot that answers questions about restaurant menus.',
    stack: ['AI', 'Web development'], url: 'https://github.com/Rishboy39/Menu-Master',
  },
  {
    title: 'Gauss elimination solver', category: 'Software', visual: 'grid',
    summary: 'A tool for solving systems of linear equations using Gauss-Jordan elimination.',
    stack: ['Python', 'HTML', 'CSS'], url: 'https://github.com/Rishboy39/gauss-Elimination',
  },
  {
    title: 'Python file organizer', category: 'Software', visual: 'terminal',
    summary: 'A small automation utility that sorts local files based on their file extensions.',
    stack: ['Python', 'Automation'], url: 'https://github.com/Rishboy39/Files-Cleaner',
  },
  {
    title: 'Car website', category: 'Software', visual: 'web',
    summary: 'An early web project that explored HTML, CSS and front-end design.',
    stack: ['HTML', 'CSS'], url: 'https://github.com/Rishboy39/Car-Website',
  },
  {
    title: 'Basic chatbot', category: 'Software', visual: 'terminal',
    summary: 'An early experiment with question-and-answer logic and JSON-based data storage.',
    stack: ['Python', 'JSON'], url: 'https://github.com/Rishboy39/Chatbot',
  },
];

export const experience = [
  { role: 'Frontend Developer', organization: 'Gatekeep AI', period: '2024',
    description: 'Collaborated with a five-person team on front-end architecture for an educational application, including authentication and backend data management with Firebase and Supabase Auth.' },
  { role: 'Design Engineer & Marketing Lead', organization: 'STEM Racing / F1 in Schools', period: '2024–2025',
    description: 'Designed a miniature race car, evaluated aerodynamics with Ansys and led sponsor outreach. The team placed third at the Western Regionals and qualified for nationals.' },
  { role: 'Co-founder & Co-president', organization: 'Inspire U', period: 'Since 2023',
    description: 'Co-founded a nonprofit that expands educational resources for underserved youth and helped raise more than $15,000.' },
];

export const skills = [
  { title: 'Programming', items: ['Python', 'Java', 'JavaScript', 'HTML & CSS'] },
  { title: 'Web & cloud', items: ['React', 'Firebase', 'Supabase Auth', 'Git'] },
  { title: 'Engineering', items: ['Arduino', 'Onshape CAD', 'Ansys', 'OpenRocket'] },
  { title: 'Fabrication', items: ['3D printing', 'CNC machining', 'Circuits', 'Sensors'] },
];
