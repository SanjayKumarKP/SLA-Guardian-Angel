// API service functions
import type { 
  SLATicket, 
  Technician, 
  SLAMetrics, 
  EscalationRule, 
  WorkloadDistribution, 
  RiskPrediction,
  ApiResponse,
  PaginatedResponse 
} from '../types';
import { API_ENDPOINTS, APP_CONFIG } from '../constants';

/**
 * Base API configuration
 */
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

/**
 * Default fetch options
 */
const defaultFetchOptions: RequestInit = {
  headers: {
    'Content-Type': 'application/json',
  },
};

/**
 * Generic API request function with error handling
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), APP_CONFIG.apiTimeout);
    
    const response = await fetch(url, {
      ...defaultFetchOptions,
      ...options,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      data,
      success: true,
    };
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    
    return {
      data: null as any,
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Ticket API functions
 */
export const ticketApi = {
  /**
   * Get all tickets with optional filtering
   */
  async getTickets(filters?: {
    priority?: string;
    status?: string;
    assignee?: string;
    riskLevel?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<SLATicket>>> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `${API_ENDPOINTS.tickets}?${queryParams.toString()}`;
    return apiRequest<PaginatedResponse<SLATicket>>(endpoint);
  },

  /**
   * Get a specific ticket by ID
   */
  async getTicket(id: string): Promise<ApiResponse<SLATicket>> {
    return apiRequest<SLATicket>(`${API_ENDPOINTS.tickets}/${id}`);
  },

  /**
   * Create a new ticket
   */
  async createTicket(ticket: Omit<SLATicket, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<SLATicket>> {
    return apiRequest<SLATicket>(API_ENDPOINTS.tickets, {
      method: 'POST',
      body: JSON.stringify(ticket),
    });
  },

  /**
   * Update an existing ticket
   */
  async updateTicket(id: string, updates: Partial<SLATicket>): Promise<ApiResponse<SLATicket>> {
    return apiRequest<SLATicket>(`${API_ENDPOINTS.tickets}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  /**
   * Delete a ticket
   */
  async deleteTicket(id: string): Promise<ApiResponse<{ deleted: boolean }>> {
    return apiRequest<{ deleted: boolean }>(`${API_ENDPOINTS.tickets}/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Get high-risk tickets
   */
  async getHighRiskTickets(): Promise<ApiResponse<SLATicket[]>> {
    return apiRequest<SLATicket[]>(`${API_ENDPOINTS.tickets}/high-risk`);
  },
};

/**
 * Technician API functions
 */
export const technicianApi = {
  /**
   * Get all technicians
   */
  async getTechnicians(): Promise<ApiResponse<Technician[]>> {
    return apiRequest<Technician[]>(API_ENDPOINTS.technicians);
  },

  /**
   * Get a specific technician by ID
   */
  async getTechnician(id: string): Promise<ApiResponse<Technician>> {
    return apiRequest<Technician>(`${API_ENDPOINTS.technicians}/${id}`);
  },

  /**
   * Update technician information
   */
  async updateTechnician(id: string, updates: Partial<Technician>): Promise<ApiResponse<Technician>> {
    return apiRequest<Technician>(`${API_ENDPOINTS.technicians}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  /**
   * Get available technicians
   */
  async getAvailableTechnicians(): Promise<ApiResponse<Technician[]>> {
    return apiRequest<Technician[]>(`${API_ENDPOINTS.technicians}/available`);
  },

  /**
   * Get technicians by skill
   */
  async getTechniciansBySkill(skill: string): Promise<ApiResponse<Technician[]>> {
    return apiRequest<Technician[]>(`${API_ENDPOINTS.technicians}/by-skill/${encodeURIComponent(skill)}`);
  },
};

/**
 * Metrics API functions
 */
export const metricsApi = {
  /**
   * Get SLA metrics
   */
  async getMetrics(timeRange?: '24h' | '7d' | '30d' | '90d'): Promise<ApiResponse<SLAMetrics>> {
    const endpoint = timeRange 
      ? `${API_ENDPOINTS.metrics}?timeRange=${timeRange}`
      : API_ENDPOINTS.metrics;
    
    return apiRequest<SLAMetrics>(endpoint);
  },

  /**
   * Get historical metrics
   */
  async getHistoricalMetrics(
    startDate: string,
    endDate: string
  ): Promise<ApiResponse<SLAMetrics[]>> {
    const queryParams = new URLSearchParams({
      startDate,
      endDate,
    });
    
    return apiRequest<SLAMetrics[]>(`${API_ENDPOINTS.metrics}/historical?${queryParams.toString()}`);
  },
};

/**
 * Workload API functions
 */
export const workloadApi = {
  /**
   * Get workload distribution
   */
  async getWorkloadDistribution(): Promise<ApiResponse<WorkloadDistribution[]>> {
    return apiRequest<WorkloadDistribution[]>(API_ENDPOINTS.workload);
  },

  /**
   * Rebalance workload
   */
  async rebalanceWorkload(rules?: {
    maxUtilization?: number;
    skillMatching?: boolean;
    preserveHighPriority?: boolean;
  }): Promise<ApiResponse<WorkloadDistribution[]>> {
    return apiRequest<WorkloadDistribution[]>(`${API_ENDPOINTS.workload}/rebalance`, {
      method: 'POST',
      body: JSON.stringify(rules || {}),
    });
  },

  /**
   * Assign ticket to technician
   */
  async assignTicket(ticketId: string, technicianId: string): Promise<ApiResponse<{ assigned: boolean }>> {
    return apiRequest<{ assigned: boolean }>(`${API_ENDPOINTS.workload}/assign`, {
      method: 'POST',
      body: JSON.stringify({ ticketId, technicianId }),
    });
  },
};

/**
 * Escalation API functions
 */
export const escalationApi = {
  /**
   * Get escalation rules
   */
  async getEscalationRules(): Promise<ApiResponse<EscalationRule[]>> {
    return apiRequest<EscalationRule[]>(API_ENDPOINTS.escalations);
  },

  /**
   * Create escalation rule
   */
  async createEscalationRule(rule: Omit<EscalationRule, 'id'>): Promise<ApiResponse<EscalationRule>> {
    return apiRequest<EscalationRule>(API_ENDPOINTS.escalations, {
      method: 'POST',
      body: JSON.stringify(rule),
    });
  },

  /**
   * Update escalation rule
   */
  async updateEscalationRule(id: string, updates: Partial<EscalationRule>): Promise<ApiResponse<EscalationRule>> {
    return apiRequest<EscalationRule>(`${API_ENDPOINTS.escalations}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  /**
   * Delete escalation rule
   */
  async deleteEscalationRule(id: string): Promise<ApiResponse<{ deleted: boolean }>> {
    return apiRequest<{ deleted: boolean }>(`${API_ENDPOINTS.escalations}/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Trigger manual escalation
   */
  async triggerEscalation(ticketId: string, ruleId: string): Promise<ApiResponse<{ escalated: boolean }>> {
    return apiRequest<{ escalated: boolean }>(`${API_ENDPOINTS.escalations}/trigger`, {
      method: 'POST',
      body: JSON.stringify({ ticketId, ruleId }),
    });
  },
};

/**
 * Prediction API functions
 */
export const predictionApi = {
  /**
   * Get risk predictions for all tickets
   */
  async getRiskPredictions(): Promise<ApiResponse<RiskPrediction[]>> {
    return apiRequest<RiskPrediction[]>(API_ENDPOINTS.predictions);
  },

  /**
   * Get risk prediction for a specific ticket
   */
  async getTicketRiskPrediction(ticketId: string): Promise<ApiResponse<RiskPrediction>> {
    return apiRequest<RiskPrediction>(`${API_ENDPOINTS.predictions}/${ticketId}`);
  },

  /**
   * Update machine learning model
   */
  async updateMLModel(): Promise<ApiResponse<{ updated: boolean; version: string }>> {
    return apiRequest<{ updated: boolean; version: string }>(`${API_ENDPOINTS.predictions}/update-model`, {
      method: 'POST',
    });
  },

  /**
   * Get model performance metrics
   */
  async getModelMetrics(): Promise<ApiResponse<{
    accuracy: number;
    precision: number;
    recall: number;
    f1Score: number;
    lastUpdated: string;
  }>> {
    return apiRequest(`${API_ENDPOINTS.predictions}/model-metrics`);
  },
};

/**
 * Notification functions (using local notifications for now)
 */
export const notificationService = {
  /**
   * Request notification permission
   */
  async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission === 'denied') {
      return false;
    }

    const permission = await Notification.requestPermission();
    return permission === 'granted';
  },

  /**
   * Show notification
   */
  async showNotification(
    title: string,
    options?: {
      body?: string;
      icon?: string;
      badge?: string;
      tag?: string;
      data?: any;
    }
  ): Promise<void> {
    const hasPermission = await this.requestPermission();
    
    if (!hasPermission) {
      console.warn('Notification permission not granted');
      return;
    }

    new Notification(title, {
      icon: '/favicon.ico',
      badge: '/badge.png',
      ...options,
    });
  },

  /**
   * Show SLA breach warning
   */
  async showSLAWarning(ticketId: string, timeRemaining: string): Promise<void> {
    await this.showNotification(
      'SLA Breach Warning',
      {
        body: `Ticket ${ticketId} may breach SLA in ${timeRemaining}`,
        tag: `sla-warning-${ticketId}`,
        data: { ticketId, type: 'sla-warning' },
      }
    );
  },

  /**
   * Show escalation notification
   */
  async showEscalationNotification(ticketId: string, escalationType: string): Promise<void> {
    await this.showNotification(
      'Ticket Escalated',
      {
        body: `Ticket ${ticketId} has been ${escalationType}`,
        tag: `escalation-${ticketId}`,
        data: { ticketId, type: 'escalation', escalationType },
      }
    );
  },
};