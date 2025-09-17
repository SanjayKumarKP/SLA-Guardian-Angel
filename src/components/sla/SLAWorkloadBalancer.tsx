import React, { useState } from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Avatar } from "../ui/avatar";
import {
  Users,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Zap,
} from "lucide-react";

interface Technician {
  id: string;
  name: string;
  avatar: string;
  currentLoad: number;
  maxCapacity: number;
  skills: string[];
  activeTickets: number;
  avgResolutionTime: string;
  slaCompliance: number;
  status: "available" | "busy" | "overloaded";
}

interface WorkloadRecommendation {
  type: "redistribute" | "escalate" | "skill_match";
  fromTechnician: string;
  toTechnician: string;
  ticketId: string;
  ticketTitle: string;
  reason: string;
  impact: string;
}

const SLAWorkloadBalancer: React.FC = () => {
  const [autoBalanceEnabled, setAutoBalanceEnabled] = useState(true);

  const technicians: Technician[] = [
    {
      id: "1",
      name: "John Smith",
      avatar: "JS",
      currentLoad: 95,
      maxCapacity: 100,
      skills: ["Database", "Backend", "Performance"],
      activeTickets: 8,
      avgResolutionTime: "6h 24m",
      slaCompliance: 78,
      status: "overloaded",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      avatar: "SJ",
      currentLoad: 60,
      maxCapacity: 100,
      skills: ["Frontend", "UI/UX", "Authentication"],
      activeTickets: 4,
      avgResolutionTime: "4h 15m",
      slaCompliance: 94,
      status: "busy",
    },
    {
      id: "3",
      name: "Mike Wilson",
      avatar: "MW",
      currentLoad: 30,
      maxCapacity: 100,
      skills: ["DevOps", "Infrastructure", "Monitoring"],
      activeTickets: 2,
      avgResolutionTime: "3h 45m",
      slaCompliance: 98,
      status: "available",
    },
    {
      id: "4",
      name: "Lisa Chen",
      avatar: "LC",
      currentLoad: 75,
      maxCapacity: 100,
      skills: ["Mobile", "API", "Testing"],
      activeTickets: 5,
      avgResolutionTime: "5h 12m",
      slaCompliance: 89,
      status: "busy",
    },
    {
      id: "5",
      name: "David Park",
      avatar: "DP",
      currentLoad: 45,
      maxCapacity: 100,
      skills: ["Security", "Backend", "Database"],
      activeTickets: 3,
      avgResolutionTime: "4h 30m",
      slaCompliance: 92,
      status: "available",
    },
  ];

  const recommendations: WorkloadRecommendation[] = [
    {
      type: "redistribute",
      fromTechnician: "John Smith",
      toTechnician: "Mike Wilson",
      ticketId: "PROJ-127",
      ticketTitle: "Server monitoring setup",
      reason: "Skill match + capacity available",
      impact: "Reduces John's load by 15%, matches Mike's DevOps expertise",
    },
    {
      type: "skill_match",
      fromTechnician: "John Smith",
      toTechnician: "David Park",
      ticketId: "PROJ-123",
      ticketTitle: "Database performance optimization",
      reason: "Better skill alignment",
      impact: "David has database expertise, 40% faster resolution expected",
    },
    {
      type: "redistribute",
      fromTechnician: "Lisa Chen",
      toTechnician: "Sarah Johnson",
      ticketId: "PROJ-128",
      ticketTitle: "Mobile app UI bug",
      reason: "Cross-training opportunity",
      impact: "Balances load, provides UI experience to Sarah",
    },
  ];

  const getStatusColor = (status: Technician["status"]) => {
    switch (status) {
      case "overloaded":
        return "bg-red-100 text-red-800 border-red-200";
      case "busy":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "available":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getLoadBarColor = (load: number) => {
    if (load >= 90) return "bg-red-500";
    if (load >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getRecommendationIcon = (type: WorkloadRecommendation["type"]) => {
    switch (type) {
      case "redistribute":
        return <RotateCcw className="w-4 h-4" />;
      case "escalate":
        return <TrendingUp className="w-4 h-4" />;
      case "skill_match":
        return <Zap className="w-4 h-4" />;
      default:
        return <ArrowRight className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between justify-between  gap-4">
        {/* Left Content - Stacked on mobile, inline on desktop */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg shrink-0">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
              Workload Balancer
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              AI-powered team capacity optimization
            </p>
          </div>
        </div>

        {/* Right Controls - Stacked on mobile, inline on desktop */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <span className="text-sm text-gray-700">Auto-balance</span>
            <button
              onClick={() => setAutoBalanceEnabled(!autoBalanceEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoBalanceEnabled ? "bg-blue-600" : "bg-gray-200"
              }`}
              aria-label={
                autoBalanceEnabled
                  ? "Disable auto-balance"
                  : "Enable auto-balance"
              }
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoBalanceEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="flex justify-stretch">
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              Generate Report
            </Button>
          </div>
        </div>
      </div>

      {/* Team Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {technicians.map((tech) => (
          <Card key={tech.id} className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-10 h-10 bg-blue-100 text-blue-700 flex items-center justify-center">
                {tech.avatar}
              </Avatar>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {tech.name}
                </p>
                <Badge
                  variant="outline"
                  className={getStatusColor(tech.status)}
                  size="sm"
                >
                  {tech.status}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Workload</span>
                  <span className="text-sm font-medium">
                    {tech.currentLoad}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getLoadBarColor(
                      tech.currentLoad
                    )}`}
                    style={{ width: `${tech.currentLoad}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Active Tickets</span>
                <span className="font-medium">{tech.activeTickets}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Avg Resolution</span>
                <span className="font-medium">{tech.avgResolutionTime}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">SLA Compliance</span>
                <span
                  className={`font-medium ${
                    tech.slaCompliance >= 90
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {tech.slaCompliance}%
                </span>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <p className="text-xs text-gray-600 mb-1">Skills</p>
                <div className="flex flex-wrap gap-1">
                  {tech.skills.slice(0, 2).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {tech.skills.length > 2 && (
                    <Badge variant="secondary" className="text-xs">
                      +{tech.skills.length - 2}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* AI Recommendations */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                AI Recommendations
              </h2>
              <p className="text-sm text-gray-600">
                Optimize workload distribution and skill matching
              </p>
            </div>
          </div>
          <Button size="sm">Apply All</Button>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex flex-col p-4 bg-white border border-gray-200 rounded-lg gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              {/* Left section (Icon + Content) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="inline-flex items-center justify-center   rounded-lg text-blue-600">
                  {getRecommendationIcon(rec.type)}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 truncate">
                      {rec.ticketId}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-sm text-gray-600 truncate">
                      {rec.ticketTitle}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-gray-600">
                      <strong>From:</strong> {rec.fromTechnician}
                    </span>
                    <ArrowRight className="w-3 h-3 text-gray-400 shrink-0" />
                    <span className="text-gray-600 truncate">
                      <strong>To:</strong> {rec.toTechnician}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{rec.reason}</p>
                </div>

                {/* Right section (Impact + Badge) */}
                <div className="text-center sm:text-right">
                  <p className="text-sm font-medium text-green-600 truncate">
                    {rec.impact}
                  </p>
                  <Badge variant="outline" className="mt-1" size="sm">
                    {rec.type.replace("_", " ")}
                  </Badge>
                </div>
              </div>

              {/* Buttons (stacked on mobile, inline on desktop) */}
              <div className="flex flex-col sm:flex-row gap-2 sm:ml-4">
                <Button size="sm" className="w-full sm:w-auto">
                  Apply
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Team Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Efficiency Gains</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Resolution Time</span>
              <span className="text-sm font-medium text-green-600">-23%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">SLA Compliance</span>
              <span className="text-sm font-medium text-green-600">+12%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Team Utilization</span>
              <span className="text-sm font-medium text-green-600">+18%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Capacity Alerts</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Overloaded</span>
              <Badge
                variant="outline"
                className="bg-red-50 text-red-700 border-red-200"
              >
                1 person
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">At Capacity</span>
              <Badge
                variant="outline"
                className="bg-yellow-50 text-yellow-700 border-yellow-200"
              >
                2 people
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Available</span>
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                2 people
              </Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Team Health</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Avg Workload</span>
              <span className="text-sm font-medium">61%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Skill Coverage</span>
              <span className="text-sm font-medium text-green-600">95%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Cross-training</span>
              <span className="text-sm font-medium text-blue-600">Active</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SLAWorkloadBalancer;
