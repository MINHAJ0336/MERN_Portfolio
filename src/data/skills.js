import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaLaravel,
  FaBootstrap, FaGitAlt, FaGithub
} from 'react-icons/fa';
import {
  SiTailwindcss, SiJquery, SiPostman, SiMysql, SiNextdotjs,
  SiTypescript, SiNodedotjs, SiExpress, SiMongodb,
  SiJsonwebtokens, SiStripe, SiSocketdotio, SiMui, SiFigma,
  SiPostgresql, SiSupabase, SiRedux, SiChartdotjs
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const skill = (name, icon, color = 'text-cyan-400', bg = 'bg-cyan-400/10') => ({
  name, icon, color, bg
});

export const skillsCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive, accessible and interactive web interfaces built with modern JavaScript frameworks.',
    skills: [
      skill('React.js', FaReact), skill('Next.js', SiNextdotjs, 'text-white'),
      skill('JavaScript (ES6+)', FaJs, 'text-yellow-400'),
      skill('TypeScript', SiTypescript, 'text-blue-400'),
      skill('HTML5', FaHtml5, 'text-orange-500'),
      skill('CSS3', FaCss3Alt, 'text-blue-500'),
      skill('React Router', FaReact), skill('jQuery', SiJquery, 'text-blue-400')
    ]
  },
  {
    id: 'ui',
    title: 'UI, Styling & Design',
    description: 'Building consistent user experiences and translating design concepts into responsive interfaces.',
    skills: [
      skill('Tailwind CSS', SiTailwindcss, 'text-teal-400'),
      skill('Material UI (MUI)', SiMui, 'text-blue-400'),
      skill('Bootstrap', FaBootstrap, 'text-purple-400'),
      skill('CSS Modules', FaCss3Alt, 'text-blue-400'),
      skill('Framer Motion', FaReact), skill('Figma', SiFigma, 'text-pink-400')
    ]
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Server-side application development, REST API integration and application workflows.',
    skills: [
      skill('Node.js', SiNodedotjs, 'text-emerald-400'),
      skill('Express.js', SiExpress, 'text-slate-200'),
      skill('REST APIs', SiPostman, 'text-amber-400'),
      skill('PHP', FaPhp, 'text-indigo-400'),
      skill('Laravel', FaLaravel, 'text-red-400'),
      skill('ASP.NET', FaReact, 'text-purple-400')
    ]
  },
  {
    id: 'database',
    title: 'Databases & Data',
    description: 'Working with document-based and relational databases for data-backed applications.',
    skills: [
      skill('MongoDB', SiMongodb, 'text-green-500'),
      skill('Mongoose', SiMongodb, 'text-green-400'),
      skill('MySQL', SiMysql, 'text-blue-300'),
      skill('PostgreSQL', SiPostgresql, 'text-sky-400'),
      skill('MS SQL Server', SiMysql, 'text-red-400'),
      skill('Supabase', SiSupabase, 'text-emerald-400')
    ]
  },
  {
    id: 'auth-state',
    title: 'Authentication & State Management',
    description: 'Implementing common authentication flows, protected application areas and shared UI state.',
    skills: [
      skill('JWT', SiJsonwebtokens, 'text-pink-400'),
      skill('RBAC', FaReact, 'text-indigo-400'),
      skill('bcrypt', FaReact, 'text-slate-200'),
      skill('OTP Authentication', FaReact, 'text-emerald-400'),
      skill('Protected Routes', FaReact),
      skill('Redux Toolkit / Redux', SiRedux, 'text-purple-400'),
      skill('Context API', FaReact)
    ]
  },
  {
    id: 'integrations',
    title: 'Integrations & Developer Tools',
    description: 'Connecting application services and collaborating through standard development workflows.',
    skills: [
      skill('Stripe', SiStripe, 'text-indigo-400'),
      skill('Socket.IO', SiSocketdotio, 'text-slate-200'),
      skill('Cloudinary', FaReact),
      skill('Nodemailer / EmailJS', FaReact),
      skill('Chart.js', SiChartdotjs, 'text-pink-400'),
      skill('Git', FaGitAlt, 'text-orange-500'),
      skill('GitHub', FaGithub, 'text-slate-200'),
      skill('Postman', SiPostman, 'text-amber-400'),
      skill('VS Code', VscVscode, 'text-sky-400')
    ]
  }
];
