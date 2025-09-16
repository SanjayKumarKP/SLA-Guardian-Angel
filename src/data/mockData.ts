// Mock data for SLA Guardian Angel components with proper TypeScript types

import type { 
  SLATicket, 
  Technician, 
  SLAMetrics, 
  EscalationRule, 
  WorkloadDistribution,
  RiskPrediction 
} from '../types/sla-guardian';

export const mockTickets: SLATicket[] = [
  {
    id: 'PROJ-123',
    title: 'Critical database performance issue affecting user login',
    priority: 'Critical',
    status: 'Open',
    assignee: 'John Smith',
    timeToSLA: 135, // 2h 15m in minutes
    slaBreachRisk: 'High',
    createdAt: new Date('2025-01-15T10:00:00Z'),
    updatedAt: new Date('2025-01-15T12:30:00Z'),
    description: 'Database queries are taking 5+ seconds to complete, impacting user authentication.',
    category: 'Infrastructure',
    customer: 'Enterprise Corp'
  },
  {
    id: 'PROJ-124',
    title: 'User login authentication problem in mobile app',
    priority: 'High',
    status: 'In Progress',
    assignee: 'Sarah Johnson',
    timeToSLA: 390, // 6h 30m in minutes
    slaBreachRisk: 'Medium',
    createdAt: new Date('2025-01-15T09:00:00Z'),
    updatedAt: new Date('2025-01-15T11:45:00Z'),
    description: 'Users cannot log in via mobile app due to OAuth integration issues.',
    category: 'Application',
    customer: 'TechStart Inc'
  },
  {
    id: 'PROJ-125',
    title: 'Email notification delay for password resets',
    priority: 'Medium',
    status: 'Waiting',
    assignee: 'Mike Wilson',
    timeToSLA: 1680, // 1d 4h in minutes
    slaBreachRisk: 'Low',
    createdAt: new Date('2025-01-14T14:00:00Z'),
    updatedAt: new Date('2025-01-15T10:00:00Z'),
    description: 'Password reset emails are delayed by 10-15 minutes.',
    category: 'Email Services',
    customer: 'Small Business LLC'
  },
  {
    id: 'PROJ-126',
    title: 'Mobile app crash on startup for iOS users',
    priority: 'High',
    status: 'In Progress',
    assignee: 'Lisa Chen',
    timeToSLA: 285, // 4h 45m in minutes
    slaBreachRisk: 'High',
    createdAt: new Date('2025-01-15T08:30:00Z'),
    updatedAt: new Date('2025-01-15T12:15:00Z'),
    description: 'iOS app crashes immediately after launch for users on iOS 17+.',
    category: 'Mobile App',
    customer: 'Global Solutions'
  },
  {
    id: 'PROJ-127',
    title: 'API rate limiting causing 429 errors',
    priority: 'Medium',
    status: 'Open',
    assignee: 'David Kumar',
    timeToSLA: 720, // 12h in minutes
    slaBreachRisk: 'Medium',
    createdAt: new Date('2025-01-15T06:00:00Z'),
    updatedAt: new Date('2025-01-15T08:30:00Z'),
    description: 'Third-party integrations are hitting rate limits during peak hours.',
    category: 'API',
    customer: 'Integration Partners'
  }
];

export const mockTechnicians: Technician[] = [
  {
    id: 'tech-001',
    name: 'John Smith',
    email: 'john.smith@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    skills: ['Database', 'Performance Optimization', 'SQL', 'Infrastructure'],
    currentWorkload: 8,
    maxCapacity: 10,
    performanceScore: 92,
    averageResolutionTime: 4.2,
    totalTicketsResolved: 156,
    slaComplianceRate: 94.5,
    status: 'Available'
  },
  {
    id: 'tech-002',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9b9b17e?w=32&h=32&fit=crop&crop=face',
    skills: ['Mobile Development', 'OAuth', 'Security', 'React Native'],
    currentWorkload: 6,
    maxCapacity: 8,
    performanceScore: 89,
    averageResolutionTime: 3.8,
    totalTicketsResolved: 134,
    slaComplianceRate: 96.2,
    status: 'Busy'
  },
  {
    id: 'tech-003',
    name: 'Mike Wilson',
    email: 'mike.wilson@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
    skills: ['Email Services', 'SMTP', 'DevOps', 'Monitoring'],
    currentWorkload: 4,
    maxCapacity: 7,
    performanceScore: 85,
    averageResolutionTime: 5.1,
    totalTicketsResolved: 98,
    slaComplianceRate: 91.8,
    status: 'Available'
  },
  {
    id: 'tech-004',
    name: 'Lisa Chen',
    email: 'lisa.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
    skills: ['iOS Development', 'Swift', 'Mobile Testing', 'App Store'],
    currentWorkload: 7,
    maxCapacity: 9,
    performanceScore: 91,
    averageResolutionTime: 4.5,
    totalTicketsResolved: 142,
    slaComplianceRate: 93.7,
    status: 'Busy'
  },
  {
    id: 'tech-005',
    name: 'David Kumar',
    email: 'david.kumar@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face',
    skills: ['API Development', 'Node.js', 'Rate Limiting', 'Microservices'],
    currentWorkload: 5,
    maxCapacity: 8,
    performanceScore: 88,
    averageResolutionTime: 4.0,
    totalTicketsResolved: 112,
    slaComplianceRate: 95.1,
    status: 'Available'
  }
];

export const mockMetrics: SLAMetrics = {
  complianceRate: 96.8,
  breachesPrevented: 138,
  costSavings: 156000,
  avgResolutionTime: 4.32,
  teamUtilization: 82.5,
  customerSatisfaction: 94.2
};

export const mockEscalationRules: EscalationRule[] = [
  {
    id: 'rule-001',
    name: 'Critical Issue Auto-Escalation',
    condition: 'priority = "Critical" AND timeToSLA < 120',
    action: 'notify_manager',
    triggerTime: 120, // 2 hours before SLA
    targetManager: 'manager-001',
    isActive: true
  },
  {
    id: 'rule-002',
    name: 'High Priority Reassignment',
    condition: 'priority = "High" AND timeToSLA < 240 AND assignee.workload > 8',
    action: 'reassign',
    triggerTime: 240, // 4 hours before SLA
    targetTeam: 'escalation-team',
    isActive: true
  },
  {
    id: 'rule-003',
    name: 'Customer VIP Escalation',
    condition: 'customer.tier = "VIP" AND timeToSLA < 360',
    action: 'escalate_priority',
    triggerTime: 360, // 6 hours before SLA
    targetManager: 'vip-manager',
    isActive: true
  },
  {
    id: 'rule-004',
    name: 'Weekend Support Escalation',
    condition: 'isWeekend = true AND priority IN ["Critical", "High"]',
    action: 'add_collaborator',
    triggerTime: 60, // 1 hour before SLA on weekends
    targetTeam: 'weekend-support',
    isActive: true
  }
];

export const mockWorkloadDistributions: WorkloadDistribution[] = [
  {
    technicianId: 'tech-001',
    technicianName: 'John Smith',
    currentTickets: 8,
    capacity: 10,
    utilizationRate: 80,
    recommendedAction: 'maintain',
    suggestedTickets: []
  },
  {
    technicianId: 'tech-002',
    technicianName: 'Sarah Johnson',
    currentTickets: 6,
    capacity: 8,
    utilizationRate: 75,
    recommendedAction: 'add_tickets',
    suggestedTickets: ['PROJ-127']
  },
  {
    technicianId: 'tech-003',
    technicianName: 'Mike Wilson',
    currentTickets: 4,
    capacity: 7,
    utilizationRate: 57,
    recommendedAction: 'add_tickets',
    suggestedTickets: ['PROJ-125', 'PROJ-128']
  },
  {
    technicianId: 'tech-004',
    technicianName: 'Lisa Chen',
    currentTickets: 7,
    capacity: 9,
    utilizationRate: 78,
    recommendedAction: 'maintain',
    suggestedTickets: []
  },
  {
    technicianId: 'tech-005',
    technicianName: 'David Kumar',
    currentTickets: 5,
    capacity: 8,
    utilizationRate: 63,
    recommendedAction: 'add_tickets',
    suggestedTickets: ['PROJ-127']
  }
];

export const mockRiskPredictions: RiskPrediction[] = [
  {
    ticketId: 'PROJ-123',
    riskScore: 95,
    riskLevel: 'High',
    factors: [
      'Complex database query optimization required',
      'Assignee has high current workload',
      'Similar issues took 6+ hours historically',
      'Customer escalation likely'
    ],
    suggestedActions: [
      'Escalate to senior database engineer immediately',
      'Engage database performance team',
      'Prepare customer communication',
      'Consider emergency maintenance window'
    ],
    confidence: 92
  },
  {
    ticketId: 'PROJ-126',
    riskScore: 85,
    riskLevel: 'High',
    factors: [
      'Mobile app issues are complex to debug',
      'iOS release cycle dependencies',
      'Assignee working on multiple critical issues',
      'App Store approval may be required'
    ],
    suggestedActions: [
      'Deploy hotfix candidate immediately',
      'Engage iOS specialist team',
      'Prepare rollback plan',
      'Coordinate with App Store team'
    ],
    confidence: 88
  },
  {
    ticketId: 'PROJ-124',
    riskScore: 75,
    riskLevel: 'Medium',
    factors: [
      'OAuth integration complexity',
      'Third-party dependency',
      'Assignee has good track record',
      'Standard resolution timeframe'
    ],
    suggestedActions: [
      'Review OAuth configuration',
      'Check third-party service status',
      'Prepare fallback authentication method',
      'Monitor progress closely'
    ],
    confidence: 85
  }
];

// Helper functions for working with mock data
export const getMockTicketById = (id: string): SLATicket | undefined => {
  return mockTickets.find(ticket => ticket.id === id);
};

export const getMockTechnicianById = (id: string): Technician | undefined => {
  return mockTechnicians.find(tech => tech.id === id);
};

export const getHighRiskTickets = (): SLATicket[] => {
  return mockTickets.filter(ticket => ticket.slaBreachRisk === 'High');
};

export const getAvailableTechnicians = (): Technician[] => {
  return mockTechnicians.filter(tech => tech.status === 'Available');
};

export const getOverloadedTechnicians = (): Technician[] => {
  return mockTechnicians.filter(tech => 
    (tech.currentWorkload / tech.maxCapacity) > 0.85
  );
};

export const getTechniciansBySkill = (skill: string): Technician[] => {
  return mockTechnicians.filter(tech => 
    tech.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
  );
};