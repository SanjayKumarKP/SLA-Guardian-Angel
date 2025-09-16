// Application constants
import type { Priority, TicketStatus, RiskLevel } from '../types';

/**
 * Application configuration
 */
export const APP_CONFIG = {
  name: 'SLA Guardian Angel',
  description: 'AI-Powered SLA Breach Prevention System',
  version: '1.0.0',
  defaultPageSize: 10,
  maxFileSize: 10 * 1024 * 1024, // 10MB
  apiTimeout: 30000, // 30 seconds
} as const;

/**
 * SLA Guardian specific constants
 */
export const SLA_GUARDIAN = {
  defaultSLAHours: 24,
  criticalSLAHours: 4,
  highSLAHours: 8,
  mediumSLAHours: 16,
  lowSLAHours: 48,
  maxWorkloadCapacity: 12,
  refreshInterval: 60000, // 1 minute
} as const;

/**
 * Priority levels and their configurations
 */
export const PRIORITY_CONFIG: Record<Priority, {
  level: number;
  color: string;
  bgColor: string;
  textColor: string;
  defaultSLAHours: number;
}> = {
  'Critical': {
    level: 4,
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-600',
    defaultSLAHours: 4,
  },
  'High': {
    level: 3,
    color: 'orange',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-600',
    defaultSLAHours: 8,
  },
  'Medium': {
    level: 2,
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-600',
    defaultSLAHours: 16,
  },
  'Low': {
    level: 1,
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
    defaultSLAHours: 48,
  },
} as const;

/**
 * Status configurations
 */
export const STATUS_CONFIG: Record<TicketStatus, {
  color: string;
  bgColor: string;
  textColor: string;
  isActive: boolean;
}> = {
  'Open': {
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-600',
    isActive: true,
  },
  'In Progress': {
    color: 'orange',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-600',
    isActive: true,
  },
  'Waiting': {
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-600',
    isActive: true,
  },
  'Resolved': {
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
    isActive: false,
  },
  'Closed': {
    color: 'gray',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-600',
    isActive: false,
  },
} as const;

/**
 * Risk level configurations
 */
export const RISK_CONFIG: Record<RiskLevel, {
  threshold: number;
  color: string;
  bgColor: string;
  textColor: string;
}> = {
  'High': {
    threshold: 70,
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-600',
  },
  'Medium': {
    threshold: 40,
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-600',
  },
  'Low': {
    threshold: 0,
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
  },
} as const;

/**
 * Navigation tabs configuration
 */
export const NAVIGATION_TABS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: 'Shield',
    description: 'System overview and key metrics',
  },
  {
    id: 'dashboard',
    label: 'Guardian Dashboard',
    icon: 'Zap',
    description: 'AI-powered risk prediction and monitoring',
  },
  {
    id: 'workload',
    label: 'Workload Balancer',
    icon: 'Users',
    description: 'Smart technician workload distribution',
  },
  {
    id: 'impact',
    label: 'Impact Analytics',
    icon: 'Target',
    description: 'Performance metrics and business impact',
  },
  {
    id: 'escalation',
    label: 'Escalation Workflow',
    icon: 'AlertTriangle',
    description: 'Automated escalation rules and workflows',
  },
] as const;

/**
 * Default escalation rules
 */
export const DEFAULT_ESCALATION_RULES = {
  critical: {
    warningTime: 120, // 2 hours before SLA
    escalationTime: 60, // 1 hour before SLA
  },
  high: {
    warningTime: 240, // 4 hours before SLA
    escalationTime: 120, // 2 hours before SLA
  },
  medium: {
    warningTime: 480, // 8 hours before SLA
    escalationTime: 240, // 4 hours before SLA
  },
  low: {
    warningTime: 960, // 16 hours before SLA
    escalationTime: 480, // 8 hours before SLA
  },
} as const;

/**
 * Integration platform configurations
 */
export const INTEGRATION_PLATFORMS = [
  {
    name: 'ServiceNow',
    logo: '/logos/servicenow.svg',
    color: 'text-green-600',
    supported: true,
  },
  {
    name: 'SLA Service Management',
    logo: '/logos/sla.svg',
    color: 'text-blue-600',
    supported: true,
  },
  {
    name: 'Freshservice',
    logo: '/logos/freshservice.svg',
    color: 'text-green-600',
    supported: true,
  },
  {
    name: 'Zendesk',
    logo: '/logos/zendesk.svg',
    color: 'text-purple-600',
    supported: true,
  },
  {
    name: 'PagerDuty',
    logo: '/logos/pagerduty.svg',
    color: 'text-green-600',
    supported: false,
  },
] as const;

/**
 * Chart color palette
 */
export const CHART_COLORS = [
  '#3B82F6', // blue-500
  '#10B981', // emerald-500
  '#F59E0B', // amber-500
  '#EF4444', // red-500
  '#8B5CF6', // violet-500
  '#06B6D4', // cyan-500
  '#84CC16', // lime-500
  '#F97316', // orange-500
] as const;

/**
 * API endpoints (would be environment-specific in a real app)
 */
export const API_ENDPOINTS = {
  tickets: '/api/tickets',
  technicians: '/api/technicians',
  metrics: '/api/metrics',
  escalations: '/api/escalations',
  predictions: '/api/predictions',
  workload: '/api/workload',
} as const;

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
  userPreferences: 'sla_guardian_preferences',
  dashboardSettings: 'sla_guardian_dashboard',
  notificationSettings: 'sla_guardian_notifications',
  themeSettings: 'sla_guardian_theme',
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  generic: 'An unexpected error occurred. Please try again.',
  network: 'Network error. Please check your connection.',
  unauthorized: 'You are not authorized to perform this action.',
  validation: 'Please check your input and try again.',
  notFound: 'The requested resource was not found.',
  serverError: 'Server error. Please try again later.',
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  ticketCreated: 'Ticket created successfully',
  ticketUpdated: 'Ticket updated successfully',
  ruleCreated: 'Escalation rule created successfully',
  ruleUpdated: 'Escalation rule updated successfully',
  settingsSaved: 'Settings saved successfully',
} as const;