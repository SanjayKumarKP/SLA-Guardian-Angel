import React, { useState } from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Avatar } from "../ui/avatar";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  AlertTriangle,
  Clock,
  Users,
  ArrowRight,
  CheckCircle,
  XCircle,
  MessageSquare,
  Bell,
  Zap,
} from "lucide-react";

interface EscalationRule {
  id: string;
  name: string;
  priority: "critical" | "high" | "medium" | "low";
  timeThreshold: string;
  escalateTo: string;
  notificationChannels: string[];
  active: boolean;
  conditions: string[];
}

interface ActiveEscalation {
  id: string;
  ticketId: string;
  ticketTitle: string;
  originalAssignee: string;
  escalatedTo: string;
  escalatedAt: string;
  reason: string;
  priority: "critical" | "high" | "medium" | "low";
  status: "pending" | "acknowledged" | "resolved" | "cancelled";
  timeRemaining: string;
  actions: EscalationAction[];
}

interface EscalationAction {
  id: string;
  type: "notification" | "reassignment" | "approval" | "comment";
  timestamp: string;
  user: string;
  description: string;
  status: "completed" | "pending" | "failed";
}

const SLAEscalationWorkflow: React.FC = () => {
  const [selectedEscalation, setSelectedEscalation] = useState<string | null>(
    null
  );
  const [newComment, setNewComment] = useState("");

  const escalationRules: EscalationRule[] = [
    {
      id: "1",
      name: "Critical Issues - Immediate Escalation",
      priority: "critical",
      timeThreshold: "30 minutes",
      escalateTo: "Senior Engineer Team",
      notificationChannels: ["Email", "Slack", "SMS"],
      active: true,
      conditions: [
        "Priority = Critical",
        "No response in 30min",
        "SLA breach risk > 90%",
      ],
    },
    {
      id: "2",
      name: "High Priority - Manager Escalation",
      priority: "high",
      timeThreshold: "2 hours",
      escalateTo: "Team Manager",
      notificationChannels: ["Email", "Slack"],
      active: true,
      conditions: [
        "Priority = High",
        "No progress in 2h",
        "SLA breach risk > 75%",
      ],
    },
    {
      id: "3",
      name: "Production Issues - Director Alert",
      priority: "critical",
      timeThreshold: "1 hour",
      escalateTo: "Engineering Director",
      notificationChannels: ["Email", "Slack", "SMS", "Phone"],
      active: true,
      conditions: [
        "Production environment",
        "Customer impact",
        "Multiple failed attempts",
      ],
    },
  ];

  const activeEscalations: ActiveEscalation[] = [
    {
      id: "1",
      ticketId: "PROJ-123",
      ticketTitle: "Critical database performance degradation",
      originalAssignee: "John Smith",
      escalatedTo: "Sarah Johnson (Senior Engineer)",
      escalatedAt: "2025-01-15 14:30",
      reason: "No response for 45 minutes, SLA breach imminent",
      priority: "critical",
      status: "acknowledged",
      timeRemaining: "1h 15m",
      actions: [
        {
          id: "1",
          type: "notification",
          timestamp: "14:30",
          user: "System",
          description: "Escalated to Senior Engineer Team",
          status: "completed",
        },
        {
          id: "2",
          type: "notification",
          timestamp: "14:35",
          user: "System",
          description: "SMS and Slack notifications sent",
          status: "completed",
        },
        {
          id: "3",
          type: "reassignment",
          timestamp: "14:40",
          user: "Sarah Johnson",
          description: "Acknowledged escalation and took ownership",
          status: "completed",
        },
      ],
    },
    {
      id: "2",
      ticketId: "PROJ-126",
      ticketTitle: "Mobile app authentication failure",
      originalAssignee: "Mike Wilson",
      escalatedTo: "Team Manager",
      escalatedAt: "2025-01-15 12:15",
      reason: "High priority ticket with no progress for 2 hours",
      priority: "high",
      status: "pending",
      timeRemaining: "3h 45m",
      actions: [
        {
          id: "1",
          type: "notification",
          timestamp: "12:15",
          user: "System",
          description: "Escalated to Team Manager",
          status: "completed",
        },
        {
          id: "2",
          type: "notification",
          timestamp: "12:15",
          user: "System",
          description: "Email notification sent to manager",
          status: "completed",
        },
      ],
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "acknowledged":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getActionIcon = (type: string) => {
    switch (type) {
      case "notification":
        return <Bell className="w-4 h-4" />;
      case "reassignment":
        return <Users className="w-4 h-4" />;
      case "approval":
        return <CheckCircle className="w-4 h-4" />;
      case "comment":
        return <MessageSquare className="w-4 h-4" />;
      default:
        return <Zap className="w-4 h-4" />;
    }
  };

  const handleAddComment = (escalationId: string) => {
    if (newComment.trim()) {
      // In a real app, this would update the escalation with the new comment
      console.log(
        `Adding comment to escalation ${escalationId}: ${newComment}`
      );
      setNewComment("");
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              SLA Escalation Workflow
            </h1>
            <p className="text-gray-600">
              Automated escalation management and tracking
            </p>
          </div>
        </div>
        <div className="lg:flex  sm:block items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">
              Auto-escalation active
            </span>
          </div>
          <Button variant="outline" size="sm">
            Configure Rules
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Escalations</p>
              <p className="text-2xl font-semibold text-gray-900">
                {activeEscalations.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending Review</p>
              <p className="text-2xl font-semibold text-gray-900">
                {activeEscalations.filter((e) => e.status === "pending").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Acknowledged</p>
              <p className="text-2xl font-semibold text-gray-900">
                {
                  activeEscalations.filter((e) => e.status === "acknowledged")
                    .length
                }
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Rules</p>
              <p className="text-2xl font-semibold text-gray-900">
                {escalationRules.filter((r) => r.active).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Escalations */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Active Escalations
            </h2>
            <Select>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {activeEscalations.map((escalation) => (
              <Card
                key={escalation.id}
                className={`p-6 cursor-pointer transition-all hover:shadow-md ${
                  selectedEscalation === escalation.id
                    ? "ring-2 ring-blue-500"
                    : ""
                }`}
                onClick={() => setSelectedEscalation(escalation.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={getPriorityColor(escalation.priority)}
                    >
                      {escalation.priority}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={getStatusColor(escalation.status)}
                    >
                      {escalation.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {escalation.timeRemaining}
                    </p>
                    <p className="text-xs text-gray-600">remaining</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-900">
                      {escalation.ticketId}: {escalation.ticketTitle}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {escalation.reason}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">From:</span>
                      <Avatar className="w-6 h-6 bg-gray-100 text-gray-700 text-xs">
                        {escalation.originalAssignee
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </Avatar>
                      <span className="font-medium">
                        {escalation.originalAssignee}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">To:</span>
                      <Avatar className="w-6 h-6 bg-blue-100 text-blue-700 text-xs">
                        {escalation.escalatedTo
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </Avatar>
                      <span className="font-medium">
                        {escalation.escalatedTo}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Escalated at {escalation.escalatedAt}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Ticket
                      </Button>
                      <Button size="sm">Take Action</Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Escalation Details & Rules */}
        <div className="space-y-6">
          {/* Selected Escalation Details */}
          {selectedEscalation && (
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Escalation Timeline
              </h3>
              <div className="space-y-4">
                {activeEscalations
                  .find((e) => e.id === selectedEscalation)
                  ?.actions.map((action) => (
                    <div key={action.id} className="flex items-start gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {getActionIcon(action.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {action.description}
                        </p>
                        <p className="text-xs text-gray-600">
                          {action.timestamp} by {action.user}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          action.status === "completed"
                            ? "bg-green-50 text-green-700"
                            : "bg-yellow-50 text-yellow-700"
                        }
                        size="sm"
                      >
                        {action.status}
                      </Badge>
                    </div>
                  ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3">Add Comment</h4>
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment about this escalation..."
                  className="mb-3"
                />
                <Button
                  size="sm"
                  onClick={() => handleAddComment(selectedEscalation)}
                  disabled={!newComment.trim()}
                >
                  Add Comment
                </Button>
              </div>
            </Card>
          )}

          {/* Escalation Rules */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Escalation Rules</h3>
              <Button variant="outline" size="sm">
                Add Rule
              </Button>
            </div>
            <div className="space-y-4">
              {escalationRules.map((rule) => (
                <div key={rule.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-gray-900">{rule.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={getPriorityColor(rule.priority)}
                        size="sm"
                      >
                        {rule.priority}
                      </Badge>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          rule.active ? "bg-green-500" : "bg-gray-400"
                        }`}
                      />
                    </div>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <strong>Threshold:</strong> {rule.timeThreshold}
                    </p>
                    <p>
                      <strong>Escalate to:</strong> {rule.escalateTo}
                    </p>
                    <p>
                      <strong>Channels:</strong>{" "}
                      {rule.notificationChannels.join(", ")}
                    </p>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-gray-600 mb-1">Conditions:</p>
                    <div className="flex flex-wrap gap-1">
                      {rule.conditions.map((condition, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs"
                        >
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SLAEscalationWorkflow;
