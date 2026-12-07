// ============================================================
// PROJECT IMAGES — src/assets/Project_PNG/ folder eke thiyenna ona
// ============================================================
import InvenZ from '../assets/Project_PNG/InvenZ.jpeg';
import ReTech from '../assets/Project_PNG/ReTech.jpeg';
import PlantDisease from '../assets/Project_PNG/PlantDisease.jpeg';
import Tripzy from '../assets/Project_PNG/Tripzy.jpeg';
import SpendWise from '../assets/Project_PNG/SpendWise.jpeg';
import TaskZen from '../assets/Project_PNG/TaskFlow.jpg';
import Pharmacy from '../assets/Project_PNG/e_Pharmacy01.jpg';
import SalonHadakari from '../assets/Project_PNG/SalonHadakari.jpeg';
import LibraryApp from '../assets/Project_PNG/LibraryApp.jpg';
import StudentPortal from '../assets/Project_PNG/StudentPortal.jpeg';
import BusBooking from '../assets/Project_PNG/BusBooking.jpeg';
import MindMate from '../assets/Project_PNG/MindMate.jpeg';
import iHungry from '../assets/Project_PNG/iHungry.jpeg';
import StudentHub from '../assets/Project_PNG/Student Hub.jpeg';

export const projectsData = [
  // ============================================================
  // ⭐ FEATURED PROJECTS (CV eke thiyena Palamu 5ma)
  // ============================================================
  {
    id: 1,
    title: 'InvenZ - Smart Inventory Management System',
    description: 'Visually comprehensive inventory management dashboard to track products, suppliers, and handle orders for local businesses. Built a RESTful backend with role-based user authentication, real-time low-stock alerts, and a responsive UI.',
    category: 'web tech',
    image: InvenZ,
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'Firebase', 'Vite', 'REST API'],
    featured: true
  },
  {
    id: 2,
    title: 'ReTech - Electronic Device Repair & Service Center Management',
    description: 'Desktop application to digitize repair center workflows including customer management, device intake, and invoicing. Features spare parts allocation with automated stock deduction and transaction handling.',
    category: 'tech',
    image: ReTech,
    tags: ['Java', 'JavaFX', 'FXML', 'CSS', 'MySQL', 'JDBC'],
    featured: true
  },
  {
    id: 3,
    title: 'Plant Disease Detection App',
    description: 'Mobile application prototype using Flutter to identify plant diseases from leaf images. Trained a CNN (MobileNetV2 with Transfer Learning) on 54,000+ images across 38 disease classes and converted it to TFLite for on-device inference.',
    category: 'health tech',
    image: PlantDisease,
    tags: ['Flutter', 'Python', 'TensorFlow Lite', 'MobileNetV2', 'CNN'],
    featured: true
  },
  {
    id: 4,
    title: 'Tripzy - Smart Travel Companion Mobile App',
    description: 'Cross-platform mobile app featuring trip planning, social feeds, and guide booking. Integrated Supabase for secure authentication and real-time messaging. Presented at National ICT Awards (NBQSA 2026) and DHACK UI/UX Competition 2026.',
    category: 'tech',
    image: Tripzy,
    tags: ['React Native', 'Expo', 'Supabase', 'TypeScript'],
    featured: true
  },
  {
    id: 5,
    title: 'SpendWise - Android Expense Tracker',
    description: 'User-friendly Android app to track daily micro-expenses and manage personal finances. Implemented dashboard summaries, expense history, and search functionalities with SQLite for local storage.',
    category: 'tech',
    image: SpendWise,
    tags: ['Java', 'Android Studio', 'SQLite', 'XML', 'RecyclerView'],
    featured: true
  },

  // ============================================================
  // WEB PROJECTS
  // ============================================================
  {
    id: 6,
    title: 'TaskZen - Team Task Management System',
    description: 'Web application for team task management with role-based access (Admin, Member) and status tracking dashboards for streamlined team collaboration.',
    category: 'web',
    image: TaskZen,
    tags: ['HTML', 'CSS', 'JavaScript'],
    featured: false
  },
  {
    id: 7,
    title: 'Pharmacy Management System',
    description: 'Complete ePharmacy solution featuring a shopping cart, admin panel, and full CRUD operations for medicines, prescriptions, and inventory management.',
    category: 'web health',
    image: Pharmacy,
    tags: ['PHP', 'MySQL', 'Bootstrap', 'CRUD'],
    featured: false
  },
  {
    id: 8,
    title: 'Salon-Hadakari - Premium Beauty Salon',
    description: 'Premium beauty salon website featuring an elegant design, online booking functionality, and service galleries for a luxury salon experience.',
    category: 'web',
    image: SalonHadakari,
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    featured: false
  },
  {
    id: 9,
    title: 'Student Project Portal - MERN Stack',
    description: 'Full-stack MERN application for managing final year projects, submissions, and evaluations with secure authentication and role-based access.',
    category: 'web tech',
    image: StudentPortal,
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'MERN'],
    featured: false
  },
  {
    id: 10,
    title: 'Bus Booking System',
    description: 'Web-based seat selection and booking system with API integration, real-time availability, and a management dashboard for operators.',
    category: 'web',
    image: BusBooking,
    tags: ['JavaScript', 'HTML', 'CSS', 'API Integration'],
    featured: false
  },
  {
    id: 11,
    title: 'StudentHub - University Portal',
    description: 'Comprehensive web application designed to streamline student academic organization—managing timetables, assignments, study resources, and school events.',
    category: 'web edu',
    image: StudentHub,
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    featured: false
  },

  // ============================================================
  // AI / HEALTH PROJECTS
  // ============================================================
  {
    id: 12,
    title: 'MindMate - AI Mental Wellness Companion',
    description: 'AI-powered mental wellness companion designed specifically for Sri Lankan university students, offering personalized support and resources.',
    category: 'health tech',
    image: MindMate,
    tags: ['JavaScript', 'AI', 'Mental Health'],
    featured: false
  },

  // ============================================================
  // DESKTOP / JAVA PROJECTS
  // ============================================================
  {
    id: 13,
    title: 'Library Management System - JavaFX',
    description: 'Desktop application to manage books, members, and borrowing records using MVC architecture. Features fine calculation and transaction handling.',
    category: 'tech',
    image: LibraryApp,
    tags: ['Java', 'JavaFX', 'SQLite', 'MVC'],
    featured: false
  },
  {
    id: 14,
    title: 'iHungry - Burger Shop Management',
    description: 'Desktop application for managing burger shop orders using MVC architecture, including order tracking, inventory management, and billing.',
    category: 'tech',
    image: iHungry,
    tags: ['Java', 'JavaFX', 'MySQL', 'MVC'],
    featured: false
  }
];