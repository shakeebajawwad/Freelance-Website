import { Freelancer } from './types';

export const freelancers: Freelancer[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'UI/UX Designer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bio: 'Award-winning designer focusing on creating minimalist digital experiences that convert.',
    rating: 4.9,
    reviewsCount: 128,
    startingPrice: 85,
    skills: ['Figma', 'Prototyping', 'User Research', 'Web Design'],
    location: 'Barcelona, Spain',
    portfolio: [
      { id: 'p1', title: 'NeoBank App', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80', category: 'Mobile App' },
      { id: 'p2', title: 'EcoCommerce Web', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', category: 'Web Design' },
    ],
    services: [
      { id: 's1', title: 'Full Website Design', description: 'Complete UI/UX design from scratch.', price: 500, category: 'Design' },
      { id: 's2', title: 'Mobile App Wireframing', description: 'UX research and lo-fi wireframes.', price: 200, category: 'Design' },
    ]
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Full Stack Developer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    bio: 'Building robust, scalable applications with clean code and modern tech stacks.',
    rating: 5.0,
    reviewsCount: 94,
    startingPrice: 95,
    skills: ['React', 'Node.js', 'TypeScript', 'Prisma'],
    location: 'San Francisco, USA',
    portfolio: [
      { id: 'p1', title: 'SaaS Dashboard', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80', category: 'Development' },
    ],
    services: [
      { id: 's1', title: 'React Performance Audit', description: 'Analyze and fix bottlenecks.', price: 300, category: 'Development' },
    ]
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'Motion Designer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Bringing stories to life through cinematic motion design and 3D animations.',
    rating: 4.8,
    reviewsCount: 56,
    startingPrice: 120,
    skills: ['After Effects', 'Cinema 4D', 'Blender', 'Lottie'],
    location: 'London, UK',
    portfolio: [
      { id: 'p1', title: 'Cyberpunk Intro', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80', category: 'Animation' },
    ],
    services: [
      { id: 's1', title: 'Logo Animation', description: 'Custom 2D/3D logo reveal.', price: 150, category: 'Animation' },
    ]
  }
];
