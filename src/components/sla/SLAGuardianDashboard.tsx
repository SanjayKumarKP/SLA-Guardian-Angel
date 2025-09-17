import React from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import {
  Shield,
  AlertTriangle,
  Clock,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type {
  SLAGuardianDashboardProps,
  SLATicket,
  SLAMetrics,
} from "../../types/sla-guardian";

interface DashboardSLATicket extends SLATicket {
  riskScore: number;
  timeRemaining: string;
  slaDeadline: string;
  nextAction?: string;
}

interface DashboardSLAMetrics {
  breachesPrevented: number;
  complianceRate: number;
  averageResolutionTime: string;
  costSavings: string;
  ticketsAtRisk: number;
  activeEscalations: number;
}

const SLAGuardianDashboard: React.FC<SLAGuardianDashboardProps> = ({
  tickets: propTickets,
  technicians,
  metrics: propMetrics,
}) => {
  const mockTickets: DashboardSLATicket[] = [
    {
      id: "PROJ-123",
      title: "Critical database performance issue",
      priority: "Critical",
      status: "Open",
      assignee: "John Smith",
      timeToSLA: 135, // 2h 15m in minutes
      slaBreachRisk: "High",
      createdAt: new Date("2025-01-15T10:00:00Z"),
      updatedAt: new Date("2025-01-15T12:30:00Z"),
      riskScore: 95,
      timeRemaining: "2h 15m",
      slaDeadline: "Today 4:00 PM",
      nextAction: "Escalate to senior engineer",
    },
    {
      id: "PROJ-124",
      title: "User login authentication problem",
      priority: "High",
      status: "In Progress",
      assignee: "Sarah Johnson",
      timeToSLA: 390, // 6h 30m in minutes
      slaBreachRisk: "Medium",
      createdAt: new Date("2025-01-15T09:00:00Z"),
      updatedAt: new Date("2025-01-15T11:45:00Z"),
      riskScore: 75,
      timeRemaining: "6h 30m",
      slaDeadline: "Today 8:00 PM",
      nextAction: "Review authentication logs",
    },
    {
      id: "PROJ-125",
      title: "Email notification delay",
      priority: "Medium",
      status: "Waiting",
      assignee: "Mike Wilson",
      timeToSLA: 1680, // 1d 4h in minutes
      slaBreachRisk: "Low",
      createdAt: new Date("2025-01-14T14:00:00Z"),
      updatedAt: new Date("2025-01-15T10:00:00Z"),
      riskScore: 25,
      timeRemaining: "1d 4h",
      slaDeadline: "Tomorrow 2:00 PM",
    },
    {
      id: "PROJ-126",
      title: "Mobile app crash on startup",
      priority: "High",
      status: "In Progress",
      assignee: "Lisa Chen",
      timeToSLA: 285, // 4h 45m in minutes
      slaBreachRisk: "High",
      createdAt: new Date("2025-01-15T08:30:00Z"),
      updatedAt: new Date("2025-01-15T12:15:00Z"),
      riskScore: 85,
      timeRemaining: "4h 45m",
      slaDeadline: "Today 6:00 PM",
      nextAction: "Deploy hotfix candidate",
    },
  ];

  const metrics: DashboardSLAMetrics = propMetrics
    ? {
        breachesPrevented: propMetrics.breachesPrevented || 27,
        complianceRate: propMetrics.complianceRate || 96.8,
        averageResolutionTime: `${
          propMetrics.avgResolutionTime?.toFixed(1) || "4.5"
        }h`,
        costSavings: `${propMetrics.costSavings?.toLocaleString() || "45,200"}`,
        ticketsAtRisk: 3,
        activeEscalations: 2,
      }
    : {
        breachesPrevented: 27,
        complianceRate: 96.8,
        averageResolutionTime: "4h 32m",
        costSavings: "$45,200",
        ticketsAtRisk: 3,
        activeEscalations: 2,
      };

  // Use provided tickets or fallback to mock data
  const displayTickets = propTickets || mockTickets;

  const getRiskBadgeColor = (risk: SLATicket["slaBreachRisk"]): string => {
    switch (risk) {
      case "High":
        return "bg-red-100 text-red-800 border-red-200";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: SLATicket["priority"]): string => {
    switch (priority) {
      case "Critical":
        return "text-red-600";
      case "High":
        return "text-orange-600";
      case "Medium":
        return "text-yellow-600";
      case "Low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              SLA Guardian Angel
            </h1>
            <p className="text-gray-600">
              AI-powered SLA breach prediction and prevention
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1 bg-green-100 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-700">Live Monitoring</span>
          </div>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Breaches Prevented</p>
              <p className="text-2xl font-semibold text-gray-900">
                {metrics.breachesPrevented}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Compliance Rate</p>
              <p className="text-2xl font-semibold text-gray-900">
                {metrics.complianceRate}%
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Resolution</p>
              <p className="text-2xl font-semibold text-gray-900">
                {metrics.averageResolutionTime}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Zap className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Cost Savings</p>
              <p className="text-2xl font-semibold text-gray-900">
                {metrics.costSavings}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">At Risk</p>
              <p className="text-2xl font-semibold text-gray-900">
                {metrics.ticketsAtRisk}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Users className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Escalations</p>
              <p className="text-2xl font-semibold text-gray-900">
                {metrics.activeEscalations}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Risk Tickets Table */}
      <Card className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2 sm:mb-0">
            High-Risk Tickets
          </h2>
          <Badge
            variant="outline"
            className="bg-red-50 text-red-700 border-red-200 self-start sm:self-auto"
          >
            {displayTickets.filter((t) => t.slaBreachRisk === "High").length}{" "}
            Critical
          </Badge>
        </div>

        <div className="space-y-4">
          {displayTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="flex flex-col p-4 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow gap-3 sm:gap-0 sm:flex-row sm:items-center sm:justify-between"
            >
              {/* Left section (Badge + Title + Assignee) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Badge className={getRiskBadgeColor(ticket.slaBreachRisk)}>
                    {ticket.slaBreachRisk}
                  </Badge>
                  <span className="text-sm font-medium text-gray-900 truncate">
                    {ticket.id}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {ticket.title}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    Assigned to {ticket.assignee}
                  </p>
                </div>
              </div>

              {/* Middle section (Risk Score + Time + SLA) */}
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center sm:justify-between">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">
                    {ticket.riskScore}%
                  </p>
                  <p className="text-xs text-gray-600">Risk Score</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">
                    {ticket.timeRemaining}
                  </p>
                  <p className="text-xs text-gray-600">Remaining</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {ticket.slaDeadline}
                  </p>
                  <p className="text-xs text-gray-600">SLA Deadline</p>
                </div>
                <div className="flex items-center justify-center sm:justify-start">
                  <span
                    className={`text-xs font-medium uppercase tracking-wide ${getPriorityColor(
                      ticket.priority
                    )}`}
                  >
                    {ticket.priority}
                  </span>
                </div>
              </div>

              {/* Right section (Action) */}
              {ticket.nextAction && (
                <div className="sm:ml-4 text-center sm:text-right mt-2 sm:mt-0">
                  <p className="text-sm font-medium text-blue-600 truncate">
                    {ticket.nextAction}
                  </p>
                  <p className="text-xs text-gray-600">Recommended Action</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              AI Guardian Insights
            </h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-700">
                • <strong>PROJ-123</strong> has a 95% breach probability.
                Recommend immediate escalation to senior engineer.
              </p>
              <p className="text-sm text-gray-700">
                • <strong>Team workload imbalance detected:</strong> John Smith
                has 8 critical tickets vs team average of 3.
              </p>
              <p className="text-sm text-gray-700">
                • <strong>Pattern identified:</strong> Database issues typically
                take 2.3x longer than estimated. Adjusting SLA buffers.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SLAGuardianDashboard;
