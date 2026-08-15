import { Database, Code2, Layout, Wrench } from 'lucide-react'

export const projects = [
  {
    id: 'payment-integration',
    title: 'Stripe & PayPal Integration',
    tagline: 'E-commerce Payment Solution',
    category: 'Payments',
    icon: Database,
    gradient: 'from-purple-600 to-blue-600',
    gallery: [
      { src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop', caption: 'Payment dashboard overview' },
      { src: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop', caption: 'Transaction monitoring view' },
      { src: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop', caption: 'Checkout flow' },
    ],
    description:
      "Implemented secure payment gateway integration using Stripe and PayPal APIs for an e-commerce platform. Built a robust payment processing system with support for multiple payment methods, subscription billing, and real-time transaction monitoring.",
    highlights: [
      'Integrated Stripe API for credit card payments with 3D Secure authentication',
      'Implemented PayPal Express Checkout for seamless user experience',
      'Built subscription billing system with recurring payment management',
      'Created real-time transaction monitoring dashboard with analytics',
      'Implemented webhook handling for payment status updates',
    ],
    stack: ['Stripe API', 'PayPal API', '.NET Core', 'React', 'SQL Server'],
    keyFeatures: 'Multi-payment support, Secure transactions, Real-time monitoring',
    links: { live: null, repo: null },
    featured: true,
  },
  {
    id: 'enterprise-features',
    title: '.NET Core & Angular New Features',
    tagline: 'Feature Enhancement Project',
    category: 'Enterprise',
    icon: Code2,
    gradient: 'from-green-600 to-teal-600',
    gallery: [
      { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop', caption: 'Reporting module with data visualization' },
      { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop', caption: 'Role-based access control settings' },
    ],
    description:
      'Developed and deployed new features for an existing enterprise application using .NET Core backend and Angular frontend. Enhanced system functionality with improved performance, user experience, and business logic implementation.',
    highlights: [
      'Developed advanced reporting module with data visualization charts',
      'Implemented role-based access control (RBAC) for enhanced security',
      'Created real-time notification system using SignalR',
      'Optimized database queries reducing load time by 40%',
      'Built responsive Angular components with improved UX/UI',
    ],
    stack: ['.NET Core', 'Angular', 'TypeScript', 'Entity Framework', 'REST API'],
    keyFeatures: 'Feature enhancement, Performance optimization, UX improvements',
    links: { live: null, repo: null },
    featured: true,
  },
  {
    id: 'sticky-tasks',
    title: 'Sticky Tasks — Laravel & React',
    tagline: 'Productivity Solution',
    category: 'Productivity',
    icon: Layout,
    gradient: 'from-orange-500 to-red-600',
    gallery: [
      { src: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop', caption: 'Task board with drag-and-drop' },
    ],
    description:
      'Sticky Tasks is a comprehensive web portal designed to streamline task management, time tracking, and cardboard management processes with seamless integration of React on the front-end and Laravel on the back-end.',
    highlights: [
      'Built comprehensive task management system with drag-and-drop functionality',
      'Implemented time tracking features with automated reporting',
      'Created cardboard management for visual project organization',
      'Developed RESTful APIs using Laravel for backend operations',
      'Built responsive React frontend with real-time updates',
    ],
    stack: ['Laravel', 'React', 'PHP', 'MySQL', 'REST API'],
    keyFeatures: 'Task management, Time tracking, Cardboard organization',
    links: { live: null, repo: null },
    featured: true,
  },
  {
    id: 'repairflow',
    title: 'RepairFlow',
    tagline: 'Repair Business Management Platform',
    category: 'Management Suite',
    icon: Wrench,
    gradient: 'from-indigo-500 to-violet-600',
    // No real screenshots yet — add entries here once available, e.g.:
    // { src: '/projects/repairflow-dashboard.png', caption: 'Job dashboard' }
    gallery: [],
    description:
      'An all-in-one management platform built for a repairing business, covering the full operational workflow from customer intake to job completion and billing — replacing a mix of spreadsheets and manual processes with a single system.',
    highlights: [
      'Job and complaint tracking from intake through resolution, with status history',
      'Quote/estimate generation and technician scheduling',
      'Customer, vendor, and employee management with role-based access',
      'Purchase order and inventory tracking tied to vendor records',
      'Finance and expense management with reporting',
      'Support for outsourced repair jobs alongside in-house technicians',
    ],
    stack: ['React', 'Next.js', 'Supabase', 'PostgreSQL'],
    keyFeatures: 'Job & complaint tracking, Scheduling, Inventory & purchasing, Finance & expense management',
    links: { live: null, repo: null },
    featured: true,
  },
]

/*
  To add a new project, append an object with this shape to the array above:

  {
    id: 'unique-slug',
    title: 'Project Title',
    tagline: 'One-line category/summary',
    category: 'Category Name',  // used for the filter pills, reuse an existing category or add a new one
    icon: Code2,               // any lucide-react icon
    gradient: 'from-pink-600 to-purple-600',
    gallery: [                 // optional — omit or leave [] until you have real screenshots
      { src: 'https://... or /local-image.png', caption: 'What this screenshot shows' },
    ],
    description: 'Short paragraph describing the project.',
    highlights: ['What you built #1', 'What you built #2'],
    stack: ['Tech 1', 'Tech 2'],
    keyFeatures: 'Comma-separated key features',
    links: { live: 'https://...', repo: 'https://...' }, // or null
    featured: true,
  }
*/
