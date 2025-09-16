// SLA Guardian Angel TypeScript Definitions

export interface SLATicket {
  id: string;
  title: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Waiting' | 'Resolved' | 'Closed';
  assignee: string;
  timeToSLA: number; // minutes remaining
  slaBreachRisk: 'High' | 'Medium' | 'Low';
  createdAt: Date;
  updatedAt: Date;
  description?: string;
  category?: string;
  customer?: string;
}

export interface Technician {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  skills: string[];
  currentWorkload: number;
  maxCapacity: number;
  performanceScore: number;
  averageResolutionTime: number; // in hours
  totalTicketsResolved: number;
  slaComplianceRate: number; // percentage
  status: 'Available' | 'Busy' | 'Away' | 'Offline';
}

export interface SLAMetrics {
  complianceRate: number;
  breachesPrevented: number;
  costSavings: number;
  avgResolutionTime: number;
  teamUtilization: number;
  customerSatisfaction: number;
}

export interface EscalationRule {
  id: string;
  name: string;
  condition: string;
  action: 'reassign' | 'notify_manager' | 'escalate_priority' | 'add_collaborator';
  triggerTime: number; // minutes before SLA breach
  targetTeam?: string;
  targetManager?: string;
  isActive: boolean;
}

export interface WorkloadDistribution {
  technicianId: string;
  technicianName: string;
  currentTickets: number;
  capacity: number;
  utilizationRate: number;
  recommendedAction?: 'add_tickets' | 'remove_tickets' | 'maintain';
  suggestedTickets?: string[];
}

export interface SLAGuardianDashboardProps {
  tickets?: SLATicket[];
  technicians?: Technician[];
  metrics?: SLAMetrics;
}

export interface WorkloadBalancerProps {
  technicians?: Technician[];
  tickets?: SLATicket[];
  distributions?: WorkloadDistribution[];
}

export interface ImpactDashboardProps {
  metrics?: SLAMetrics;
  timeRange?: '24h' | '7d' | '30d' | '90d';
}

export interface EscalationWorkflowProps {
  rules?: EscalationRule[];
  tickets?: SLATicket[];
}

export interface RiskPrediction {
  ticketId: string;
  riskScore: number; // 0-100
  riskLevel: 'High' | 'Medium' | 'Low';
  factors: string[];
  suggestedActions: string[];
  confidence: number; // 0-100
}

export interface NotificationSettings {
  emailEnabled: boolean;
  slackEnabled: boolean;
  teamsEnabled: boolean;
  smsEnabled: boolean;
  notifyOnHighRisk: boolean;
  notifyOnEscalation: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
}

export type ViewType = 'overview' | 'dashboard' | 'workload' | 'impact' | 'escalation';

export interface AppState {
  currentView: ViewType;
  isLoading: boolean;
  error?: string;
}