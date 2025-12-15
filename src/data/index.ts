import { Category, ResourceType, PlaybookAsset } from '../types';

export const resourceTypes: ResourceType[] = [
  {
    id: 'ebook',
    name: 'Ebook',
    description: 'Comprehensive guides and digital books',
    icon: '📚',
    color: '#3B82F6'
  },
  {
    id: 'guide',
    name: 'Guide',
    description: 'Step-by-step instructional content',
    icon: '📋',
    color: '#10B981'
  },
  {
    id: 'checklist',
    name: 'Checklist',
    description: 'Action items and verification lists',
    icon: '✅',
    color: '#F59E0B'
  },
  {
    id: 'document',
    name: 'Document',
    description: 'Reference materials and documentation',
    icon: '📄',
    color: '#8B5CF6'
  }
];

export const categories: Category[] = [
  {
    id: 'marketing',
    name: 'Marketing',
    topics: [
      { id: 'digital-marketing', name: 'Digital Marketing', category: 'marketing' },
      { id: 'content-strategy', name: 'Content Strategy', category: 'marketing' },
      { id: 'seo', name: 'SEO', category: 'marketing' },
      { id: 'social-media', name: 'Social Media', category: 'marketing' },
      { id: 'email-campaigns', name: 'Email Campaigns', category: 'marketing' }
    ]
  },
  {
    id: 'sales',
    name: 'Sales',
    topics: [
      { id: 'lead-generation', name: 'Lead Generation', category: 'sales' },
      { id: 'crm', name: 'CRM Management', category: 'sales' },
      { id: 'negotiation', name: 'Negotiation', category: 'sales' },
      { id: 'closing', name: 'Closing Techniques', category: 'sales' },
      { id: 'account-management', name: 'Account Management', category: 'sales' }
    ]
  },
  {
    id: 'operations',
    name: 'Operations',
    topics: [
      { id: 'process-optimization', name: 'Process Optimization', category: 'operations' },
      { id: 'project-management', name: 'Project Management', category: 'operations' },
      { id: 'supply-chain', name: 'Supply Chain', category: 'operations' },
      { id: 'quality-control', name: 'Quality Control', category: 'operations' },
      { id: 'logistics', name: 'Logistics', category: 'operations' }
    ]
  }
];

export const playbookAssets: PlaybookAsset[] = [
  {
    id: 'digital-marketing-ebook',
    title: 'Complete Digital Marketing Guide',
    description: 'A comprehensive ebook covering all aspects of digital marketing strategies and tactics.',
    resourceType: 'ebook',
    category: 'marketing',
    topics: ['digital-marketing', 'content-strategy', 'seo'],
    isSaved: false,
    lastUpdated: '2024-01-15'
  },
  {
    id: 'social-media-checklist',
    title: 'Social Media Management Checklist',
    description: 'Essential checklist for managing social media presence across platforms.',
    resourceType: 'checklist',
    category: 'marketing',
    topics: ['social-media'],
    isSaved: true,
    lastUpdated: '2024-01-10'
  },
  {
    id: 'sales-process-guide',
    title: 'Sales Process Optimization Guide',
    description: 'Step-by-step guide to improving your sales process and closing rates.',
    resourceType: 'guide',
    category: 'sales',
    topics: ['lead-generation', 'crm', 'closing'],
    isSaved: false,
    lastUpdated: '2024-01-12'
  },
  {
    id: 'negotiation-tactics-document',
    title: 'Advanced Negotiation Tactics',
    description: 'Professional negotiation strategies and tactics for complex deals.',
    resourceType: 'document',
    category: 'sales',
    topics: ['negotiation', 'closing'],
    isSaved: true,
    lastUpdated: '2024-01-08'
  },
  {
    id: 'project-management-ebook',
    title: 'Modern Project Management',
    description: 'Complete guide to project management methodologies and best practices.',
    resourceType: 'ebook',
    category: 'operations',
    topics: ['project-management'],
    isSaved: false,
    lastUpdated: '2024-01-14'
  },
  {
    id: 'quality-control-checklist',
    title: 'Quality Control Procedures',
    description: 'Standard procedures and checklists for maintaining quality standards.',
    resourceType: 'checklist',
    category: 'operations',
    topics: ['quality-control'],
    isSaved: true,
    lastUpdated: '2024-01-11'
  }
];
