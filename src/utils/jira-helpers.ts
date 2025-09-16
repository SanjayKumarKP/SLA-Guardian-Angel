// SLA utility functions and helpers
import type { Priority, TicketStatus, RiskLevel } from '../types';

/**
 * Get priority color class for SLA priority levels
 */
export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'Critical': return 'text-red-600';
    case 'High': return 'text-orange-600';
    case 'Medium': return 'text-yellow-600';
    case 'Low': return 'text-green-600';
    default: return 'text-gray-600';
  }
};

/**
 * Get priority background color class for SLA priority levels
 */
export const getPriorityBgColor = (priority: Priority): string => {
  switch (priority) {
    case 'Critical': return 'bg-red-100';
    case 'High': return 'bg-orange-100';
    case 'Medium': return 'bg-yellow-100';
    case 'Low': return 'bg-green-100';
    default: return 'bg-gray-100';
  }
};

/**
 * Get status color class for ticket status
 */
export const getStatusColor = (status: TicketStatus): string => {
  switch (status) {
    case 'Open': return 'text-blue-600';
    case 'In Progress': return 'text-orange-600';
    case 'Waiting': return 'text-yellow-600';
    case 'Resolved': return 'text-green-600';
    case 'Closed': return 'text-gray-600';
    default: return 'text-gray-600';
  }
};

/**
 * Get status background color class for ticket status
 */
export const getStatusBgColor = (status: TicketStatus): string => {
  switch (status) {
    case 'Open': return 'bg-blue-100';
    case 'In Progress': return 'bg-orange-100';
    case 'Waiting': return 'bg-yellow-100';
    case 'Resolved': return 'bg-green-100';
    case 'Closed': return 'bg-gray-100';
    default: return 'bg-gray-100';
  }
};

/**
 * Get risk level color class
 */
export const getRiskColor = (risk: RiskLevel): string => {
  switch (risk) {
    case 'High': return 'text-red-600';
    case 'Medium': return 'text-yellow-600';
    case 'Low': return 'text-green-600';
    default: return 'text-gray-600';
  }
};

/**
 * Get risk level background color class
 */
export const getRiskBgColor = (risk: RiskLevel): string => {
  switch (risk) {
    case 'High': return 'bg-red-100';
    case 'Medium': return 'bg-yellow-100';
    case 'Low': return 'bg-green-100';
    default: return 'bg-gray-100';
  }
};

/**
 * Format time remaining in human readable format
 */
export const formatTimeRemaining = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  } else if (minutes < 1440) { // less than 24 hours
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  } else {
    const days = Math.floor(minutes / 1440);
    const remainingHours = Math.floor((minutes % 1440) / 60);
    return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
  }
};

/**
 * Calculate SLA breach probability based on various factors
 */
export const calculateBreachProbability = (
  timeToSLA: number,
  assigneeWorkload: number,
  ticketComplexity: number,
  historicalData?: { avgResolutionTime: number; successRate: number }
): number => {
  let probability = 0;
  
  // Time factor (higher risk as time decreases)
  if (timeToSLA < 60) probability += 40;
  else if (timeToSLA < 240) probability += 25;
  else if (timeToSLA < 480) probability += 15;
  else probability += 5;
  
  // Workload factor
  if (assigneeWorkload > 8) probability += 20;
  else if (assigneeWorkload > 6) probability += 10;
  else if (assigneeWorkload > 4) probability += 5;
  
  // Complexity factor
  probability += ticketComplexity * 5;
  
  // Historical data factor
  if (historicalData) {
    const historicalFactor = (1 - historicalData.successRate / 100) * 20;
    probability += historicalFactor;
  }
  
  return Math.min(Math.max(probability, 0), 100);
};

/**
 * Determine if a ticket needs escalation
 */
export const needsEscalation = (
  timeToSLA: number,
  priority: Priority,
  assigneeWorkload: number
): boolean => {
  switch (priority) {
    case 'Critical':
      return timeToSLA < 120 || assigneeWorkload > 8;
    case 'High':
      return timeToSLA < 240 || assigneeWorkload > 9;
    case 'Medium':
      return timeToSLA < 480 || assigneeWorkload > 10;
    case 'Low':
      return timeToSLA < 960 || assigneeWorkload > 12;
    default:
      return false;
  }
};

/**
 * Get recommended actions based on ticket analysis
 */
export const getRecommendedActions = (
  timeToSLA: number,
  priority: Priority,
  assigneeWorkload: number,
  ticketCategory?: string
): string[] => {
  const actions: string[] = [];
  
  if (needsEscalation(timeToSLA, priority, assigneeWorkload)) {
    actions.push('Escalate to senior engineer');
  }
  
  if (assigneeWorkload > 8) {
    actions.push('Consider reassignment');
  }
  
  if (timeToSLA < 60) {
    actions.push('Immediate attention required');
  }
  
  if (ticketCategory === 'Database' && timeToSLA < 240) {
    actions.push('Engage database specialist');
  }
  
  if (ticketCategory === 'Security' && priority === 'Critical') {
    actions.push('Notify security team');
  }
  
  return actions;
};

/**
 * Sort tickets by urgency/priority
 */
export const sortTicketsByUrgency = <T extends { priority: Priority; timeToSLA: number }>(
  tickets: T[]
): T[] => {
  return tickets.sort((a, b) => {
    // First sort by priority
    const priorityOrder = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    
    if (priorityDiff !== 0) {
      return priorityDiff;
    }
    
    // Then by time to SLA (ascending - less time = higher urgency)
    return a.timeToSLA - b.timeToSLA;
  });
};

/**
 * Filter tickets by risk level
 */
export const filterTicketsByRisk = <T extends { slaBreachRisk: RiskLevel }>(
  tickets: T[],
  riskLevel: RiskLevel
): T[] => {
  return tickets.filter(ticket => ticket.slaBreachRisk === riskLevel);
};

/**
 * Calculate team utilization percentage
 */
export const calculateTeamUtilization = (
  technicians: Array<{ currentWorkload: number; maxCapacity: number }>
): number => {
  const totalWorkload = technicians.reduce((sum, tech) => sum + tech.currentWorkload, 0);
  const totalCapacity = technicians.reduce((sum, tech) => sum + tech.maxCapacity, 0);
  
  return totalCapacity > 0 ? (totalWorkload / totalCapacity) * 100 : 0;
};