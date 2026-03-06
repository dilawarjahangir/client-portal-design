import { Eye, Heart, Share2, Users, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { KPICard } from "../components/dashboard/KPICard";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export function Overview() {
  const kpis = [
    { title: "Total Reach", value: "2.4M", change: 12.5, icon: Eye, trend: "up" as const },
    { title: "Engagement Rate", value: "4.8%", change: -2.3, icon: Heart, trend: "down" as const },
    { title: "Posts Published", value: "156", change: 8.1, icon: Share2, trend: "up" as const },
    { title: "Active Campaigns", value: "12", icon: Users, trend: "neutral" as const },
  ];

  // Performance trend data (7 days)
  const performanceData = [
    { day: "Mon", reach: 320000, engagement: 14500, posts: 18 },
    { day: "Tue", reach: 285000, engagement: 13200, posts: 22 },
    { day: "Wed", reach: 410000, engagement: 18900, posts: 25 },
    { day: "Thu", reach: 375000, engagement: 17100, posts: 20 },
    { day: "Fri", reach: 450000, engagement: 21600, posts: 28 },
    { day: "Sat", reach: 390000, engagement: 16800, posts: 15 },
    { day: "Sun", reach: 340000, engagement: 15300, posts: 12 },
  ];

  // Platform comparison data
  const platformData = [
    { platform: "Instagram", posts: 45, engagement: 8200 },
    { platform: "Facebook", posts: 38, engagement: 6500 },
    { platform: "Twitter", posts: 52, engagement: 4800 },
    { platform: "LinkedIn", posts: 21, engagement: 3200 },
  ];

  // Content type distribution
  const contentTypeData = [
    { name: "Image Posts", value: 45, color: "#3b82f6" },
    { name: "Video", value: 30, color: "#8b5cf6" },
    { name: "Carousel", value: 15, color: "#10b981" },
    { name: "Stories", value: 10, color: "#f59e0b" },
  ];

  // Engagement over time (30 days)
  const engagementData = [
    { date: "Feb 1", likes: 4200, comments: 890, shares: 450 },
    { date: "Feb 5", likes: 3800, comments: 920, shares: 380 },
    { date: "Feb 10", likes: 5100, comments: 1150, shares: 520 },
    { date: "Feb 15", likes: 4600, comments: 980, shares: 470 },
    { date: "Feb 20", likes: 6200, comments: 1320, shares: 640 },
    { date: "Feb 24", likes: 5800, comments: 1280, shares: 590 },
  ];

  const upcomingMilestones = [
    { title: "Q1 Campaign Launch", date: "Mar 1, 2026", status: "on-track" as const },
    { title: "Brand Refresh Completion", date: "Mar 15, 2026", status: "at-risk" as const },
    { title: "Content Audit", date: "Mar 30, 2026", status: "on-track" as const },
  ];

  const recentUpdates = [
    { action: "Instagram campaign approved", user: "Sarah Chen", time: "2 hours ago" },
    { action: "New template created: Product Launch", user: "Mike Johnson", time: "5 hours ago" },
    { action: "Brand kit updated", user: "Emily Davis", time: "1 day ago" },
    { action: "March calendar finalized", user: "Alex Kim", time: "2 days ago" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">Welcome back! Here's what's happening.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Download Report</Button>
          <Button>Quick Actions</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Performance Trend Chart */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">7-Day Performance Trend</h3>
          <p className="text-sm text-gray-600 mt-1">Reach and engagement metrics over the past week</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="reach"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Reach"
              dot={{ fill: "#3b82f6" }}
            />
            <Line
              type="monotone"
              dataKey="engagement"
              stroke="#8b5cf6"
              strokeWidth={2}
              name="Engagement"
              dot={{ fill: "#8b5cf6" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Platform Comparison & Content Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Performance Bar Chart */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Platform Performance</h3>
            <p className="text-sm text-gray-600 mt-1">Posts and engagement by platform</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="platform" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="posts" fill="#3b82f6" name="Posts" radius={[4, 4, 0, 0]} />
              <Bar dataKey="engagement" fill="#10b981" name="Engagement" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Content Type Distribution Pie Chart */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Content Type Distribution</h3>
            <p className="text-sm text-gray-600 mt-1">Breakdown of content by type</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={contentTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {contentTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Engagement Metrics Area Chart */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Engagement Metrics (30 Days)</h3>
          <p className="text-sm text-gray-600 mt-1">Likes, comments, and shares over time</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={engagementData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="likes"
              stackId="1"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.6}
              name="Likes"
            />
            <Area
              type="monotone"
              dataKey="comments"
              stackId="1"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.6}
              name="Comments"
            />
            <Area
              type="monotone"
              dataKey="shares"
              stackId="1"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.6}
              name="Shares"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Milestones */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Milestones</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {upcomingMilestones.map((milestone, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="mt-0.5">
                  {milestone.status === "on-track" ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{milestone.title}</p>
                  <p className="text-sm text-gray-600">{milestone.date}</p>
                </div>
                <StatusBadge status={milestone.status === "on-track" ? "success" : "warning"}>
                  {milestone.status === "on-track" ? "On Track" : "At Risk"}
                </StatusBadge>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Updates */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Updates</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {recentUpdates.map((update, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{update.action}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    by {update.user} · {update.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Button variant="outline" className="justify-start">Create Content</Button>
          <Button variant="outline" className="justify-start">Schedule Post</Button>
          <Button variant="outline" className="justify-start">Review Approvals</Button>
          <Button variant="outline" className="justify-start">View Analytics</Button>
        </div>
      </Card>
    </div>
  );
}