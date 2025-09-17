import React, { useState } from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";
import {
  TrendingUp,
  DollarSign,
  Target,
  Clock,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Download,
} from "lucide-react";

const SLAImpactDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState("30d");

  // Sample data for charts
  const breachPrevention = [
    { month: "Jan", prevented: 15, occurred: 8, target: 20 },
    { month: "Feb", prevented: 22, occurred: 5, target: 20 },
    { month: "Mar", prevented: 18, occurred: 7, target: 20 },
    { month: "Apr", prevented: 27, occurred: 3, target: 20 },
    { month: "May", prevented: 31, occurred: 2, target: 20 },
    { month: "Jun", prevented: 25, occurred: 4, target: 20 },
  ];

  const complianceData = [
    { week: "Week 1", compliance: 89, baseline: 75 },
    { week: "Week 2", compliance: 92, baseline: 75 },
    { week: "Week 3", compliance: 88, baseline: 75 },
    { week: "Week 4", compliance: 96, baseline: 75 },
  ];

  const costSavingsData = [
    { category: "Penalty Avoidance", amount: 45200, color: "#10B981" },
    { category: "Efficiency Gains", amount: 28500, color: "#3B82F6" },
    { category: "Resource Optimization", amount: 15800, color: "#8B5CF6" },
    { category: "Customer Retention", amount: 67300, color: "#F59E0B" },
  ];

  const resolutionTrends = [
    { priority: "Critical", before: 8.5, after: 5.2, improvement: 39 },
    { priority: "High", before: 6.2, after: 4.1, improvement: 34 },
    { priority: "Medium", before: 4.8, after: 3.6, improvement: 25 },
    { priority: "Low", before: 3.2, after: 2.8, improvement: 13 },
  ];

  const teamPerformance = [
    { name: "John Smith", before: 78, after: 95, tickets: 45 },
    { name: "Sarah Johnson", before: 85, after: 94, tickets: 38 },
    { name: "Mike Wilson", before: 92, after: 98, tickets: 29 },
    { name: "Lisa Chen", before: 81, after: 89, tickets: 42 },
    { name: "David Park", before: 88, after: 92, tickets: 35 },
  ];

  const totalCostSavings = costSavingsData.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg">
            <Target className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              SLA Impact Dashboard
            </h1>
            <p className="text-gray-600">
              Track compliance improvements and cost savings
            </p>
          </div>
        </div>
        <div className="lg:flex sm:block items-center gap-4 sm:mb-5">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">SLA Compliance</p>
              <p className="text-2xl font-semibold text-gray-900">96.8%</p>
              <p className="text-sm text-green-600">+21.8% from baseline</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Cost Savings</p>
              <p className="text-2xl font-semibold text-gray-900">
                ${totalCostSavings.toLocaleString()}
              </p>
              <p className="text-sm text-blue-600">This quarter</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Resolution Time</p>
              <p className="text-2xl font-semibold text-gray-900">4h 32m</p>
              <p className="text-sm text-purple-600">-31% improvement</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Breaches Prevented</p>
              <p className="text-2xl font-semibold text-gray-900">138</p>
              <p className="text-sm text-red-600">Last 6 months</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="financial">Financial Impact</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Breach Prevention Chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  SLA Breach Prevention
                </h3>
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-700 border-green-200"
                >
                  +127% improvement
                </Badge>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={breachPrevention}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="prevented" fill="#10B981" name="Prevented" />
                  <Bar dataKey="occurred" fill="#EF4444" name="Occurred" />
                  <Bar
                    dataKey="target"
                    fill="#6B7280"
                    name="Target"
                    opacity={0.3}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Compliance Trend */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Compliance Trend
                </h3>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Current</span>
                  <div className="w-3 h-3 bg-gray-300 rounded-full ml-4"></div>
                  <span className="text-sm text-gray-600">Baseline</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={complianceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis domain={[70, 100]} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="compliance"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.2}
                    name="Current Compliance (%)"
                  />
                  <Line
                    type="monotone"
                    dataKey="baseline"
                    stroke="#6B7280"
                    strokeDasharray="5 5"
                    name="Baseline (%)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Resolution Time Improvements */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Resolution Time Improvements by Priority
              </h3>
              <Badge
                variant="outline"
                className="bg-blue-50 text-blue-700 border-blue-200"
              >
                Avg -28% improvement
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {resolutionTrends.map((item) => (
                <div
                  key={item.priority}
                  className="p-4 bg-white border border-gray-200 rounded-lg"
                >
                  <h4 className="font-medium text-gray-900 mb-3">
                    {item.priority}
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Before</span>
                      <span className="font-medium">{item.before}h</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">After</span>
                      <span className="font-medium text-green-600">
                        {item.after}h
                      </span>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Improvement</span>
                        <span className="font-medium text-green-600">
                          -{item.improvement}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Team Performance Improvement
            </h3>
            <div className="space-y-4">
              {teamPerformance.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-700">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member.name}</p>
                      <p className="text-sm text-gray-600">
                        {member.tickets} tickets resolved
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Before</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {member.before}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">After</p>
                      <p className="text-lg font-semibold text-green-600">
                        {member.after}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Improvement</p>
                      <p className="text-lg font-semibold text-blue-600">
                        +{member.after - member.before}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Cost Savings Breakdown
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={costSavingsData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="amount"
                  >
                    {costSavingsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => `$${value.toLocaleString()}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Financial Impact Details
              </h3>
              <div className="space-y-4">
                {costSavingsData.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium text-gray-900">
                        {item.category}
                      </span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      ${item.amount.toLocaleString()}
                    </span>
                  </div>
                ))}
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">
                      Total Savings
                    </span>
                    <span className="text-xl font-bold text-green-600">
                      ${totalCostSavings.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              ROI Analysis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">
                  Implementation Cost
                </p>
                <p className="text-2xl font-bold text-gray-900">$25,000</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Total Savings</p>
                <p className="text-2xl font-bold text-green-600">
                  ${totalCostSavings.toLocaleString()}
                </p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">ROI</p>
                <p className="text-2xl font-bold text-purple-600">
                  {Math.round((totalCostSavings / 25000 - 1) * 100)}%
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Weekly Performance Metrics
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={complianceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="compliance"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    name="Compliance Rate (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Key Performance Indicators
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">First Response Time</span>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">-45%</p>
                    <p className="text-sm text-gray-600">12m avg</p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Customer Satisfaction</span>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">+23%</p>
                    <p className="text-sm text-gray-600">4.7/5.0</p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Escalation Rate</span>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">-67%</p>
                    <p className="text-sm text-gray-600">2.1%</p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Repeat Tickets</span>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">-52%</p>
                    <p className="text-sm text-gray-600">8.3%</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SLAImpactDashboard;
