
import React from 'react';
import { Project, Expense, SiteLog, Document } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Skyline Heights Villa',
    client: 'John Doe Properties',
    status: 'Active',
    budget: 2500000,
    spent: 1200000,
    startDate: '2023-11-01',
    completionDate: '2024-12-15',
    progress: 48,
    thumbnail: 'https://picsum.photos/seed/p1/400/300'
  },
  {
    id: 'p2',
    name: 'Cyber-Residencies Block A',
    client: 'Nova Nexus Investments',
    status: 'Active',
    budget: 8500000,
    spent: 3100000,
    startDate: '2024-01-10',
    completionDate: '2025-06-30',
    progress: 32,
    thumbnail: 'https://picsum.photos/seed/p2/400/300'
  }
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 'e1',
    projectId: 'p1',
    description: 'Foundation Cement Supply',
    amount: 45000,
    category: 'Materials',
    status: 'Approved',
    date: '2024-03-01',
    vendor: 'QuarryMasters Co.'
  },
  {
    id: 'e2',
    projectId: 'p1',
    description: 'Electric Wiring Overtime',
    amount: 12000,
    category: 'Labor',
    status: 'Pending',
    date: '2024-03-05',
    vendor: 'Sparky Bros'
  },
  {
    id: 'e3',
    projectId: 'p1',
    description: 'Crane Rental (Extra 2 Days)',
    amount: 8500,
    category: 'Equipment',
    status: 'Flagged',
    date: '2024-03-08',
    vendor: 'HeavyLift Ltd.',
    aiAuditNotes: 'Possible duplicate or unplanned overrun detected. Previous logs show crane was scheduled to leave on the 6th.'
  }
];

export const MOCK_SITE_LOGS: SiteLog[] = [
  {
    id: 'l1',
    projectId: 'p1',
    date: '2024-03-10',
    author: 'Chief Engineer Mike',
    content: 'Poured second floor slab. Quality control checked. Reinforcement matches structural blueprint v2.1.',
    images: ['https://picsum.photos/seed/l1/400/300'],
    weather: 'Sunny, 28°C'
  }
];
