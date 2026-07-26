import StudentHub from '../assets/Project_PNG/Student Hub.jpeg';
import ChargeNET from '../assets/Project_PNG/tp1.jpg';
import MindMeister from '../assets/Project_PNG/tp2.jpg';
import TechBridge from '../assets/Project_PNG/tp3.jpg';
import OtherBuddy from '../assets/Project_PNG/Other Buddy\'s.jpeg';
import Pharmacy from '../assets/Project_PNG/Pharmacy.jpeg';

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
  }
];