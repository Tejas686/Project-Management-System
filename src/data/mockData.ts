import { User, Project, Task } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@example.com',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    role: 'admin'
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    role: 'manager'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    role: 'member'
  },
  {
    id: '4',
    name: 'Emily Chen',
    email: 'emily@example.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    role: 'member'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Website Redesign',
    description: 'Complete overhaul of the company website with modern design and improved UX',
    status: 'active',
    priority: 'high',
    startDate: '2024-01-15',
    endDate: '2024-03-30',
    progress: 65,
    teamMembers: ['1', '2', '3'],
    color: '#3B82F6',
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    title: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android platforms',
    status: 'planning',
    priority: 'medium',
    startDate: '2024-02-01',
    endDate: '2024-06-15',
    progress: 15,
    teamMembers: ['2', '3', '4'],
    color: '#10B981',
    createdAt: '2024-01-20'
  },
  {
    id: '3',
    title: 'Data Analytics Platform',
    description: 'Advanced analytics dashboard for business intelligence',
    status: 'completed',
    priority: 'high',
    startDate: '2023-10-01',
    endDate: '2024-01-15',
    progress: 100,
    teamMembers: ['1', '4'],
    color: '#6366F1',
    createdAt: '2023-09-25'
  },
  {
    id: '4',
    title: 'Marketing Campaign',
    description: 'Q1 2024 digital marketing campaign across multiple channels',
    status: 'on-hold',
    priority: 'low',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    progress: 30,
    teamMembers: ['2'],
    color: '#F59E0B',
    createdAt: '2023-12-15'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design Homepage Layout',
    description: 'Create wireframes and mockups for the new homepage design',
    status: 'completed',
    priority: 'high',
    assignedTo: '2',
    projectId: '1',
    dueDate: '2024-02-15',
    tags: ['design', 'ui/ux'],
    createdAt: '2024-01-15',
    completedAt: '2024-02-10'
  },
  {
    id: '2',
    title: 'Implement Responsive Navigation',
    description: 'Code the responsive navigation menu with mobile hamburger menu',
    status: 'in-progress',
    priority: 'medium',
    assignedTo: '3',
    projectId: '1',
    dueDate: '2024-02-28',
    tags: ['frontend', 'responsive'],
    createdAt: '2024-02-01'
  },
  {
    id: '3',
    title: 'Database Schema Design',
    description: 'Design database schema for the mobile app backend',
    status: 'todo',
    priority: 'high',
    assignedTo: '4',
    projectId: '2',
    dueDate: '2024-03-15',
    tags: ['backend', 'database'],
    createdAt: '2024-02-05'
  },
  {
    id: '4',
    title: 'User Authentication System',
    description: 'Implement secure user login and registration system',
    status: 'todo',
    priority: 'high',
    assignedTo: '1',
    projectId: '2',
    dueDate: '2024-03-20',
    tags: ['backend', 'security'],
    createdAt: '2024-02-08'
  },
  {
    id: '5',
    title: 'Performance Optimization',
    description: 'Optimize website loading speed and performance metrics',
    status: 'in-progress',
    priority: 'medium',
    assignedTo: '3',
    projectId: '1',
    dueDate: '2024-03-10',
    tags: ['performance', 'optimization'],
    createdAt: '2024-02-12'
  },
  {
    id: '6',
    title: 'Content Management System',
    description: 'Build admin panel for content management',
    status: 'todo',
    priority: 'low',
    assignedTo: '2',
    projectId: '1',
    dueDate: '2024-03-25',
    tags: ['backend', 'cms'],
    createdAt: '2024-02-15'
  }
];