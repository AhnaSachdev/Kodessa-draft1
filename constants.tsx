
import React from 'react';
import { 
  Code, 
  Mic, 
  Users, 
  Trophy, 
  BookOpen, 
  Brain, 
  Globe, 
  Calculator, 
  Smartphone, 
  Settings, 
  PenTool, 
  UserPlus, 
  Palette 
} from 'lucide-react';
import { Initiative, Event, Project, TeamMember, DomainGroup, TeacherCoordinator } from './types';

export const INITIATIVES: Initiative[] = [
  { id: '1', title: 'Hackathons', description: 'The society organises hackathons to encourage innovation, teamwork, and problem solving in real-world scenarios.', icon: <Trophy size={24} /> },
  { id: '2', title: 'Speaker Sessions', description: 'Monthly talks from industry leaders at Google, Meta, and more.', icon: <Mic size={24} /> },
];

export const EVENTS: Event[] = [
  { 
    id: '1', 
    title: 'WTM I/O Recap 2024', 
    date: 'Oct 25, 2024', 
    speaker: 'Sarah Jenkins', 
    tags: ['Community', 'Tech'], 
    image: 'https://picsum.photos/seed/event1/600/400' 
  },
  { 
    id: '2', 
    title: 'Fullstack with Gemini', 
    date: 'Nov 02, 2024', 
    speaker: 'Maya Rao', 
    tags: ['Workshop', 'AI'], 
    image: 'https://picsum.photos/seed/event2/600/400' 
  },
  { 
    id: '3', 
    title: 'KODESSA Hackathon', 
    date: 'Dec 12, 2024', 
    speaker: 'Team Kodessa', 
    tags: ['Competition'], 
    image: 'https://picsum.photos/seed/event3/600/400' 
  },
];

export const PREVIOUS_EVENTS: Event[] = [
  {
    id: 'p1',
    title: 'AI Bootcamp 2025',
    description: 'Mastering neural networks and generative AI through intensive lab sessions.',
    date: 'January 15, 2025',
    speaker: 'KODESSA AI Team',
    tags: ['Bootcamp', 'AI'],
    image: 'https://picsum.photos/seed/p1/800/500'
  },
  {
    id: 'p2',
    title: 'Kodethon 3.0 — Open for All',
    description: 'An online competitive coding challenge hosted on HackerRank, open to coders of all experience levels. Think fast, code faster, and compete for glory.',
    date: 'February 07, 2025',
    time: '9:00 PM (Online)',
    platform: 'HackerRank',
    speaker: 'HackerRank Team',
    tags: ['HACKATHON', 'COMPETITIVE CODING'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    title: 'INNOKODE — Fueling Ideas, Empowering Innovation',
    description: 'An offline ideathon inviting teams to present innovative solutions across Health, Education, AI, and Sustainability. Collaborate, pitch, and compete for on-the-spot recognition.',
    date: 'October 27, 2024',
    time: '9:00 AM – 4:00 PM (1-hour lunch break included)',
    location: 'Venue: Campus 14 Seminar Hall',
    teamSize: 'Team Size: 2–3 Members',
    format: '2–3 Slide PPT | 5-Minute Pitch',
    results: 'On-the-Spot Results Announcement',
    speaker: 'Innovation Vertical',
    tags: ['IDEATHON', 'INNOVATION'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    tracks: [
      { title: 'Health', description: 'Leverage technology to improve healthcare access in remote and underserved areas through telemedicine, mobile health solutions, and community-driven care models.' },
      { title: 'Education', description: 'Create adaptive learning platforms that personalize student experiences using gamification, intelligent recommendations, and tailored learning paths.' },
      { title: 'Open AI', description: 'Build accessible AI tools that simplify everyday tasks and enhance decision-making for users in daily life.' },
      { title: 'Sustainability & Environment', description: 'Develop tech-driven solutions that reduce carbon footprints, promote eco-friendly practices, and empower sustainable living.' }
    ]
  },
  {
    id: 'p4',
    title: 'What’s Next for Intelligence?',
    description: 'An insightful session exploring Machine Learning, Deep Learning, and Cognitive Intelligence, led by Dr. Rishi Raj.',
    about: 'The session covered emerging advancements in Machine Learning, Deep Learning, and Cognitive Learning, discussing the future direction of AI and its real-world impact.',
    date: 'October 15, 2024',
    time: '6:30 PM',
    location: 'Venue: KIIT University',
    speaker: 'Dr. Rishi Raj',
    speakerBio: 'Assistant Professor, KIIT | IIT (BHU), IIT (Patna)',
    tags: ['TECH TALK', 'AI / ML'],
    image: 'https://images.unsplash.com/photo-1591115765373-520b7a217297?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROJECTS: Project[] = [
  { 
    id: '1', 
    title: 'EcoTrack Mobile', 
    description: 'Sustainability tracking app built with React Native.', 
    tags: ['React Native', 'Firebase'], 
    image: 'https://picsum.photos/seed/proj1/600/400' 
  },
  { 
    id: '2', 
    title: 'MediConnect AI', 
    description: 'Health diagnostic assistant using Gemini API.', 
    tags: ['Next.js', 'Python', 'AI'], 
    image: 'https://picsum.photos/seed/proj2/600/400' 
  },
  { 
    id: '3', 
    title: 'Women in STEM Portal', 
    description: 'A resource sharing platform for university students.', 
    tags: ['React', 'Tailwind', 'Node'], 
    image: 'https://picsum.photos/seed/proj3/600/400' 
  },
];

export const TEAM: TeamMember[] = [
  { id: '1', name: 'Elena Vance', role: 'President', image: 'https://i.pravatar.cc/150?u=elena', linkedin: '#' },
  { id: '2', name: 'Sofia Rodriguez', role: 'Vice President', image: 'https://i.pravatar.cc/150?u=sofia', linkedin: '#' },
  { id: '3', name: 'Priya Sharma', role: 'Tech Lead', image: 'https://i.pravatar.cc/150?u=priya', linkedin: '#' },
  { id: '4', name: 'Amara Okafor', role: 'Design Lead', image: 'https://i.pravatar.cc/150?u=amara', linkedin: '#' },
  { id: '5', name: 'Chloe Chen', role: 'Events Lead', image: 'https://i.pravatar.cc/150?u=chloe', linkedin: '#' },
];

export const TEACHER_COORDINATORS: TeacherCoordinator[] = [
  { 
    name: "Dr. Rishi Raj", 
    department: "Assistant Professor, KIIT | IIT (BHU), IIT (Patna)", 
    image: "https://i.pravatar.cc/150?u=rishiraj", 
    linkedin: "https://linkedin.com/in/drrishiraj" 
  },
  { 
    name: "Dr. Sarah Johnson", 
    department: "Associate Professor, School of Computer Engineering", 
    image: "https://i.pravatar.cc/150?u=sarahj", 
    linkedin: "https://linkedin.com/in/sarahjohnson" 
  },
];

export const DOMAIN_GROUPS: DomainGroup[] = [
  {
    category: "TECHNICAL DOMAINS",
    domains: [
      {
        name: "AI / ML",
        icon: <Brain size={24} />,
        head: { name: "Jaishree Jaiswal", roll: "2329184", year: "3rd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=jaishree" },
        members: [
          { name: "Sanya Bharti", roll: "2329223", year: "2nd Year", linkedin: "#" },
          { name: "Sanya Sinha", roll: "24155570", year: "1st Year", linkedin: "#" },
          { name: "Kaushiki Guha", roll: "24155251", year: "1st Year", linkedin: "#" },
          { name: "Aastha Srivastava", roll: "24155146", year: "1st Year", linkedin: "#" }
        ]
      },
      {
        name: "Web Development",
        icon: <Globe size={24} />,
        head: { name: "Tishya Jena", roll: "24051222", year: "2nd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=tishya" },
        members: [
          { name: "Tanisha Ghosh", roll: "24051219", year: "1st Year", linkedin: "#" },
          { name: "Sristee Shrivastava", roll: "2405093", year: "2nd Year", linkedin: "#" },
          { name: "Abhipsa Rath", roll: "2405777", year: "1st Year", linkedin: "#" },
          { name: "Sanya Sinha", roll: "24155570", year: "1st Year", linkedin: "#" }
        ]
      },
      {
        name: "Competitive Programming",
        icon: <Calculator size={24} />,
        head: { name: "Sneha Biswas", roll: "24051057", year: "2nd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=sneha" },
        members: [
          { name: "N Puspanjali Reddy", roll: "2405132", year: "2nd Year", linkedin: "#" },
          { name: "Sikruti Mahapatra", roll: "24051056", year: "1st Year", linkedin: "#" },
          { name: "Anubha Goyal", roll: "24155159", year: "1st Year", linkedin: "#" },
          { name: "Tejashwani Singh", roll: "24155665", year: "1st Year", linkedin: "#" }
        ]
      },
      {
        name: "App Development",
        icon: <Smartphone size={24} />,
        head: { name: "Pratyusha Mohanty", roll: "23053287", year: "3rd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=pratyusha" },
        members: [
          { name: "Tejashwani Singh", roll: "24155665", year: "1st Year", linkedin: "#" },
          { name: "Maya Singh", roll: "23051122", year: "2nd Year", linkedin: "#" }
        ]
      }
    ]
  },
  {
    category: "NON-TECHNICAL DOMAINS",
    domains: [
      {
        name: "Operations",
        icon: <Settings size={24} />,
        head: { name: "Sanya Sinha", roll: "24155570", year: "2nd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=sanyas" },
        members: [
          { name: "Ritika Ray", roll: "24155001", year: "1st Year", linkedin: "#" }
        ]
      },
      {
        name: "Content Writing",
        icon: <PenTool size={24} />,
        head: { name: "Lavanya Nandi", roll: "2429016", year: "2nd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=lavanya" },
        members: [
          { name: "Anubha Goyal", roll: "24155159", year: "1st Year", linkedin: "#" }
        ]
      },
      {
        name: "Human Resource",
        icon: <UserPlus size={24} />,
        head: { name: "N Puspanjali Reddy", roll: "2405132", year: "2nd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=puspanjali" },
        members: [
          { name: "Isha Kapoor", roll: "24051999", year: "1st Year", linkedin: "#" }
        ]
      },
      {
        name: "Graphic Design",
        icon: <Palette size={24} />,
        head: { name: "Payal Majumdar", roll: "23051930", year: "2nd Year", linkedin: "#", image: "https://i.pravatar.cc/150?u=payal" },
        members: [
          { name: "Kriti Verma", roll: "23051888", year: "2nd Year", linkedin: "#" }
        ]
      }
    ]
  }
];
