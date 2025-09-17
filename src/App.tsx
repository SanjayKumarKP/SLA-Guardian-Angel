import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import SLAGuardianDashboard from "./components/sla/SLAGuardianDashboard";
import SLAWorkloadBalancer from "./components/sla/SLAWorkloadBalancer";
import SLAImpactDashboard from "./components/sla/SLAImpactDashboard";
import SLAEscalationWorkflow from "./components/sla/SLAEscalationWorkflow";
import {
  Shield,
  Users,
  Target,
  AlertTriangle,
  Zap,
  TrendingUp,
  DollarSign,
  Clock,
} from "lucide-react";
import type { ViewType } from "./types/sla-guardian";
import { mockMetrics } from "./data/mockData";

interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  bgColor: string;
  iconColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
  buttonText,
  onClick,
  bgColor,
  iconColor,
}) => (
  <Card
    className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
    onClick={onClick}
  >
    <div
      className={`flex items-center justify-center w-12 h-12 ${bgColor} rounded-lg mb-4`}
    >
      <Icon className={`w-6 h-6 ${iconColor}`} />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm mb-4">{description}</p>
    <Button variant="outline" size="sm" className="w-full">
      {buttonText}
    </Button>
  </Card>
);

interface MetricCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  metrics: Array<{
    label: string;
    value: string;
    color: string;
  }>;
  bgColor: string;
  iconColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  icon: Icon,
  title,
  metrics,
  bgColor,
  iconColor,
}) => (
  <Card className="p-6">
    <div className="flex items-center gap-3 mb-4">
      <div className={`p-2 ${bgColor} rounded-lg`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    </div>
    <div className="space-y-3">
      {metrics.map((metric, index) => (
        <div key={index} className="flex justify-between">
          <span className="text-gray-600">{metric.label}</span>
          <span className={`font-semibold ${metric.color}`}>
            {metric.value}
          </span>
        </div>
      ))}
    </div>
  </Card>
);

export default function App(): JSX.Element {
  const [currentView, setCurrentView] = useState<ViewType>("overview");

  return (
    <div className="min-h-screen bg-gray-50 ">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 mb-30  ">
        <div className="max-w-7xl mx-auto px-4 head-space sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  SLA Guardian Angel
                </h1>
                <p className="text-sm text-gray-500">
                  AI-Powered SLA Breach Prevention System
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live Monitoring Active
              </Badge>
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 ">
        <Tabs
          value={currentView}
          onValueChange={(value: string) => setCurrentView(value as ViewType)}
        >
          <TabsList className="grid w-full  sm:grid-cols-10 md:grid-cols-10 lg:grid-cols-5 mb-8 m-space ">
            <TabsTrigger value="overview" className="flex items-center  gap-2">
              <Shield className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-2 ">
              <Zap className="w-4 h-4" />
              Guardian Dashboard
            </TabsTrigger>
            <TabsTrigger value="workload" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Workload Balancer
            </TabsTrigger>
            <TabsTrigger value="impact" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Impact Analytics
            </TabsTrigger>
            <TabsTrigger value="escalation" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Escalation Workflow
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Hero Section */}
            <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <div className="text-center max-w-4xl mx-auto">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-6">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  AI-Powered SLA Guardian Angel
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Detect at-risk tickets before they miss deadlines. Prevent SLA
                  breaches with intelligent prediction, automated escalation,
                  and smart workload distribution.
                </p>
                <div className="flex items-center justify-center space-x-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {mockMetrics.complianceRate}%
                    </p>
                    <p className="text-sm text-gray-600">SLA Compliance</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">
                      {mockMetrics.breachesPrevented}
                    </p>
                    <p className="text-sm text-gray-600">Breaches Prevented</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                      ${(mockMetrics.costSavings / 1000).toFixed(0)}K
                    </p>
                    <p className="text-sm text-gray-600">Cost Savings</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard
                icon={Zap}
                title="AI-Powered Prediction"
                description="Detects at-risk tickets before they miss deadlines with 95% accuracy using machine learning algorithms."
                buttonText="View Dashboard"
                onClick={() => setCurrentView("dashboard")}
                bgColor="bg-blue-100"
                iconColor="text-blue-600"
              />

              <FeatureCard
                icon={Users}
                title="Smart Workload Balancing"
                description="AI distributes tickets evenly based on technician skills, capacity, and historical performance."
                buttonText="View Balancer"
                onClick={() => setCurrentView("workload")}
                bgColor="bg-purple-100"
                iconColor="text-purple-600"
              />

              <FeatureCard
                icon={AlertTriangle}
                title="Automated Escalation"
                description="Notifies managers and reassigns tickets automatically before breaches occur with customizable rules."
                buttonText="View Workflow"
                onClick={() => setCurrentView("escalation")}
                bgColor="bg-orange-100"
                iconColor="text-orange-600"
              />

              <FeatureCard
                icon={Target}
                title="Impact Analytics"
                description="Track SLA compliance improvements, cost savings, and team performance with detailed analytics."
                buttonText="View Analytics"
                onClick={() => setCurrentView("impact")}
                bgColor="bg-green-100"
                iconColor="text-green-600"
              />
            </div>

            {/* Key Benefits */}
            <div className="grid md:grid-cols-3 gap-6">
              <MetricCard
                icon={TrendingUp}
                title="Improved Compliance"
                bgColor="bg-green-100"
                iconColor="text-green-600"
                metrics={[
                  {
                    label: "SLA Compliance Rate",
                    value: "+21.8%",
                    color: "text-green-600",
                  },
                  {
                    label: "Breach Prevention",
                    value: "+127%",
                    color: "text-green-600",
                  },
                  {
                    label: "Response Time",
                    value: "-45%",
                    color: "text-green-600",
                  },
                ]}
              />

              <MetricCard
                icon={DollarSign}
                title="Cost Savings"
                bgColor="bg-blue-100"
                iconColor="text-blue-600"
                metrics={[
                  {
                    label: "Penalty Avoidance",
                    value: "$45,200",
                    color: "text-blue-600",
                  },
                  {
                    label: "Efficiency Gains",
                    value: "$28,500",
                    color: "text-blue-600",
                  },
                  {
                    label: "Customer Retention",
                    value: "$67,300",
                    color: "text-blue-600",
                  },
                ]}
              />

              <MetricCard
                icon={Clock}
                title="Performance Gains"
                bgColor="bg-purple-100"
                iconColor="text-purple-600"
                metrics={[
                  {
                    label: "Resolution Time",
                    value: "-31%",
                    color: "text-purple-600",
                  },
                  {
                    label: "Team Utilization",
                    value: "+18%",
                    color: "text-purple-600",
                  },
                  {
                    label: "Customer Satisfaction",
                    value: "+23%",
                    color: "text-purple-600",
                  },
                ]}
              />
            </div>

            {/* Integration Info */}
            <Card className="p-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Seamless ITSM Integration
                </h3>
                <p className="text-gray-600 mb-6">
                  Works with ServiceNow, Jira Service Management, Freshservice,
                  and other leading ITSM platforms
                </p>
                <div className="flex items-center justify-center space-x-8 opacity-60">
                  <div className="text-gray-400 font-semibold">ServiceNow</div>
                  <div className="text-blue-600 font-semibold">Jira</div>
                  <div className="text-green-600 font-semibold">
                    Freshservice
                  </div>
                  <div className="text-purple-600 font-semibold">Zendesk</div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Component Tabs */}
          <TabsContent value="dashboard" className="space-y-6">
            <SLAGuardianDashboard />
          </TabsContent>

          <TabsContent value="workload" className="space-y-6">
            <SLAWorkloadBalancer />
          </TabsContent>

          <TabsContent value="impact" className="space-y-6">
            <SLAImpactDashboard />
          </TabsContent>

          <TabsContent value="escalation" className="space-y-6">
            <SLAEscalationWorkflow />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
