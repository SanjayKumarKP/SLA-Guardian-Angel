// Validation utility functions
import type { Priority, TicketStatus, SLATicket, Technician } from '../types';

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * SLA ticket ID validation regex (PROJECT-123 format)
 */
const SLA_TICKET_ID_REGEX = /^[A-Z]{2,10}-\d+$/;

/**
 * Validate email address
 */
export const isValidEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email.trim());
};

/**
 * Validate SLA ticket ID format
 */
export const isValidSLATicketId = (ticketId: string): boolean => {
  return SLA_TICKET_ID_REGEX.test(ticketId.trim());
};

/**
 * Validate priority value
 */
export const isValidPriority = (priority: string): priority is Priority => {
  return ['Critical', 'High', 'Medium', 'Low'].includes(priority);
};

/**
 * Validate ticket status
 */
export const isValidTicketStatus = (status: string): status is TicketStatus => {
  return ['Open', 'In Progress', 'Waiting', 'Resolved', 'Closed'].includes(status);
};

/**
 * Validate SLA ticket object
 */
export const validateSLATicket = (ticket: Partial<SLATicket>): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (!ticket.id || !isValidSLATicketId(ticket.id)) {
    errors.push('Invalid or missing ticket ID format (expected: PROJECT-123)');
  }
  
  if (!ticket.title || ticket.title.trim().length === 0) {
    errors.push('Title is required');
  } else if (ticket.title.length > 200) {
    errors.push('Title must be less than 200 characters');
  }
  
  if (!ticket.assignee || ticket.assignee.trim().length === 0) {
    errors.push('Assignee is required');
  }
  
  if (!ticket.priority || !isValidPriority(ticket.priority)) {
    errors.push('Valid priority is required (Critical, High, Medium, Low)');
  }
  
  if (!ticket.status || !isValidTicketStatus(ticket.status)) {
    errors.push('Valid status is required (Open, In Progress, Waiting, Resolved, Closed)');
  }
  
  if (ticket.timeToSLA === undefined || ticket.timeToSLA < 0) {
    errors.push('Time to SLA must be a non-negative number');
  }
  
  if (!ticket.slaBreachRisk || !['High', 'Medium', 'Low'].includes(ticket.slaBreachRisk)) {
    errors.push('Valid SLA breach risk is required (High, Medium, Low)');
  }
  
  if (!ticket.createdAt || !(ticket.createdAt instanceof Date)) {
    errors.push('Valid created date is required');
  }
  
  if (!ticket.updatedAt || !(ticket.updatedAt instanceof Date)) {
    errors.push('Valid updated date is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate technician object
 */
export const validateTechnician = (technician: Partial<Technician>): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (!technician.id || technician.id.trim().length === 0) {
    errors.push('Technician ID is required');
  }
  
  if (!technician.name || technician.name.trim().length === 0) {
    errors.push('Name is required');
  } else if (technician.name.length > 100) {
    errors.push('Name must be less than 100 characters');
  }
  
  if (!technician.email || !isValidEmail(technician.email)) {
    errors.push('Valid email address is required');
  }
  
  if (!technician.skills || !Array.isArray(technician.skills) || technician.skills.length === 0) {
    errors.push('At least one skill is required');
  }
  
  if (technician.currentWorkload === undefined || technician.currentWorkload < 0) {
    errors.push('Current workload must be a non-negative number');
  }
  
  if (technician.maxCapacity === undefined || technician.maxCapacity <= 0) {
    errors.push('Max capacity must be a positive number');
  }
  
  if (technician.currentWorkload !== undefined && 
      technician.maxCapacity !== undefined && 
      technician.currentWorkload > technician.maxCapacity) {
    errors.push('Current workload cannot exceed max capacity');
  }
  
  if (technician.performanceScore !== undefined && 
      (technician.performanceScore < 0 || technician.performanceScore > 100)) {
    errors.push('Performance score must be between 0 and 100');
  }
  
  if (technician.averageResolutionTime !== undefined && technician.averageResolutionTime < 0) {
    errors.push('Average resolution time must be non-negative');
  }
  
  if (technician.slaComplianceRate !== undefined && 
      (technician.slaComplianceRate < 0 || technician.slaComplianceRate > 100)) {
    errors.push('SLA compliance rate must be between 0 and 100');
  }
  
  if (!technician.status || !['Available', 'Busy', 'Away', 'Offline'].includes(technician.status)) {
    errors.push('Valid status is required (Available, Busy, Away, Offline)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate form field value based on field configuration
 */
export const validateFormField = (
  value: any,
  field: {
    required?: boolean;
    type: string;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    custom?: (value: any) => boolean | string;
  }
): { isValid: boolean; error?: string } => {
  // Required check
  if (field.required && (!value || (typeof value === 'string' && value.trim().length === 0))) {
    return { isValid: false, error: 'This field is required' };
  }
  
  // Skip other validations if field is empty and not required
  if (!value || (typeof value === 'string' && value.trim().length === 0)) {
    return { isValid: true };
  }
  
  // Type-specific validation
  switch (field.type) {
    case 'email':
      if (!isValidEmail(value)) {
        return { isValid: false, error: 'Please enter a valid email address' };
      }
      break;
      
    case 'number':
      if (isNaN(Number(value))) {
        return { isValid: false, error: 'Please enter a valid number' };
      }
      break;
  }
  
  // Length validation for strings
  if (typeof value === 'string') {
    if (field.minLength && value.length < field.minLength) {
      return { isValid: false, error: `Minimum length is ${field.minLength} characters` };
    }
    
    if (field.maxLength && value.length > field.maxLength) {
      return { isValid: false, error: `Maximum length is ${field.maxLength} characters` };
    }
  }
  
  // Pattern validation
  if (field.pattern && typeof value === 'string' && !field.pattern.test(value)) {
    return { isValid: false, error: 'Please enter a valid format' };
  }
  
  // Custom validation
  if (field.custom) {
    const customResult = field.custom(value);
    if (customResult !== true) {
      return { 
        isValid: false, 
        error: typeof customResult === 'string' ? customResult : 'Invalid value' 
      };
    }
  }
  
  return { isValid: true };
};

/**
 * Sanitize string input to prevent XSS
 */
export const sanitizeString = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

/**
 * Validate and sanitize user input
 */
export const sanitizeInput = (input: any): any => {
  if (typeof input === 'string') {
    return sanitizeString(input);
  }
  
  if (Array.isArray(input)) {
    return input.map(sanitizeInput);
  }
  
  if (typeof input === 'object' && input !== null) {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(input)) {
      sanitized[sanitizeString(key)] = sanitizeInput(value);
    }
    return sanitized;
  }
  
  return input;
};