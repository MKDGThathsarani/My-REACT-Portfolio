import StudentHub from '../assets/Project_PNG/Student Hub.jpeg';
import ChargeNET from '../assets/Project_PNG/tp1.jpg';
import MindMeister from '../assets/Project_PNG/tp2.jpg';
import TechBridge from '../assets/Project_PNG/tp3.jpg';
// මෙතන ඔබගේ ෆෝල්ඩරයේ තියෙන නම හරියටම දාන්න (Other_Buddys.jpg)
import OtherBuddy from '../assets/Project_PNG/Other_Buddys.jpg'; 
// මෙතන ඔබගේ ෆෝල්ඩරයේ තියෙන නම හරියටම දාන්න (e_Pharmacy01.jpg)
import Pharmacy from '../assets/Project_PNG/e_Pharmacy01.jpg'; 

// අලුතින් එකතු කරන ලද පින්තූර (ඔබ මේවා ෆෝල්ඩරයට දාලා නම් වෙනස් කරගන්න)
import LibraryApp from '../assets/Project_PNG/LibraryApp.jpg'; 
import HtmlGuide from '../assets/Project_PNG/HtmlGuide.jpg';
import TaskFlow from '../assets/Project_PNG/TaskFlow.jpg';
import IFriend from '../assets/Project_PNG/iFriend.jpg';

export const projectsData = [
  {
    id: 1,
    title: 'StudentHub - University Portal',
    description: 'A comprehensive web application designed to streamline student academic organization—managing timetables 📅, assignments 📝, study resources 📚, and school events 🎉.',
    category: 'web edu',
    image: StudentHub,
    tags: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL', 'System Design'],
    featured: true
  },
  {
    id: 2,
    title: 'ChargeNET - EV Charging Solution',
    description: 'A comprehensive platform for electric vehicle charging station management with real-time monitoring and payment integration.',
    category: 'tech',
    image: ChargeNET,
    tags: ['JavaScript', 'React', 'Node.js', 'System Design'],
    featured: false
  },
  {
    id: 3,
    title: 'MindMeister - Python Education',
    description: 'A program to teach Python lessons for students preparing for Advanced Level examinations at Gampaha Anura Madhya Maha Vidyalaya.',
    category: 'edu',
    image: MindMeister,
    tags: ['Python', 'Education', 'Tutoring'],
    featured: false
  },
  {
    id: 4,
    title: 'TechBridge Classroom',
    description: 'An initiative to bridge the gap between technology education and industry needs through workshops and field visits.',
    category: 'tech',
    image: TechBridge,
    tags: ['Workshops', 'Industry Visit', 'Electronics'],
    featured: false
  },
  {
    id: 5,
    title: 'Other Buddy - Food Delivery Platform',
    description: 'A responsive food delivery website featuring restaurant listings, online ordering, real-time tracking, and secure payment processing.',
    category: 'web',
    image: OtherBuddy,
    tags: ['HTML/CSS', 'JavaScript', 'Responsive', 'UI/UX'],
    featured: false
  },
  {
    id: 6,
    title: 'Pharmacy Management System',
    description: 'An online pharmacy platform with medicine catalog, prescription management, inventory tracking, and online consultation features.',
    category: 'web health',
    image: Pharmacy,
    tags: ['HTML/CSS', 'JavaScript', 'Healthcare', 'E-commerce'],
    featured: false
  },
  // === අලුතින් එකතු කරන ලද Projects ===
  {
    id: 7,
    title: 'Library Management System - JavaFX',
    description: 'A complete desktop application for library management built with JavaFX, featuring book tracking, member management, and fine calculation.',
    category: 'tech',
    image: LibraryApp, 
    tags: ['JavaFX', 'Java', 'Desktop App', 'OOP'],
    featured: false
  },
  {
    id: 8,
    title: 'HTML Mastery Reference Guide',
    description: 'An educational portfolio and reference guide covering over 80 semantic HTML tags, designed for Internet Technology learning.',
    category: 'web edu',
    image: HtmlGuide,
    tags: ['HTML5', 'Bootstrap', 'Web Design'],
    featured: false
  },
  {
    id: 9,
    title: 'TaskFlow - Smart Task Management',
    description: 'A smart task management system to organize daily workflows, track progress, and boost productivity with a clean user interface.',
    category: 'web',
    image: TaskFlow,
    tags: ['HTML', 'CSS', 'JavaScript'],
    featured: false
  },
  {
    id: 10,
    title: 'iFriend Contact Organizer - CLI',
    description: 'A CLI-based Java application designed to add, update, delete, search, and list contacts with built-in validations for phone numbers.',
    category: 'tech',
    image: IFriend,
    tags: ['Java', 'Data Structures', 'CLI App'],
    featured: false
  }
];