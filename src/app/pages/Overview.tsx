import { useState } from "react";
import {
  Eye,
  Heart,
  Share2,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  MessageCircle,
  Calendar,
  Target,
  FileText,
  Bell,
  Activity,
  Zap,
  BarChart3,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronRight,
  ExternalLink,
  Plus,
} from "lucide-react";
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
import { Link } from "react-router";

export function Overview() {
  const [timeRange, setTimeRange] = useState("7days");

  const kpis = [
    { title: "Total Reach", value: "2.4M", change: 12.5, icon: Eye, trend: "up" as const },
    {
      title: "Engagement Rate",
      value: "4.8%",
      change: -2.3,
      icon: Heart,
      trend: "down" as const,
    },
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

  // Integration Status
  const integrations = [
    {
      name: "Instagram",
      icon: Instagram,
      color: "#E1306C",
      status: "connected" as const,
      lastSync: "2 hours ago",
      postsToday: 12,
      health: 98,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "#1877F2",
      status: "connected" as const,
      lastSync: "2 hours ago",
      postsToday: 8,
      health: 95,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "#0A66C2",
      status: "connected" as const,
      lastSync: "3 hours ago",
      postsToday: 5,
      health: 92,
    },
    {
      name: "Twitter",
      icon: Twitter,
      color: "#1DA1F2",
      status: "error" as const,
      lastSync: "Failed",
      postsToday: 0,
      health: 0,
    },
  ];

  // Recent Posts Performance
  const recentPosts = [
    {
      id: 1,
      title: "Premium Wireless Headphones Launch",
      platform: "Instagram",
      platformColor: "#E1306C",
      time: "2 hours ago",
      views: 12500,
      likes: 890,
      comments: 67,
      shares: 45,
      engagement: 8.02,
      trend: "up" as const,
    },
    {
      id: 2,
      title: "Customer Success Story",
      platform: "LinkedIn",
      platformColor: "#0A66C2",
      time: "5 hours ago",
      views: 18900,
      likes: 1560,
      comments: 203,
      shares: 145,
      engagement: 10.1,
      trend: "up" as const,
    },
    {
      id: 3,
      title: "Spring Collection Announcement",
      platform: "Instagram",
      platformColor: "#E1306C",
      time: "1 day ago",
      views: 15600,
      likes: 1240,
      comments: 92,
      shares: 78,
      engagement: 9.04,
      trend: "up" as const,
    },
    {
      id: 4,
      title: "Tech Conference Promotion",
      platform: "Facebook",
      platformColor: "#1877F2",
      time: "1 day ago",
      views: 11200,
      likes: 780,
      comments: 68,
      shares: 52,
      engagement: 8.04,
      trend: "neutral" as const,
    },
  ];

  // Upcoming Scheduled Posts
  const upcomingPosts = [
    {
      id: 1,
      title: "Product Feature Highlight",
      platform: "Instagram",
      platformColor: "#E1306C",
      scheduledFor: "Today, 3:00 PM",
      status: "scheduled" as const,
    },
    {
      id: 2,
      title: "Weekly Newsletter Promotion",
      platform: "Facebook",
      platformColor: "#1877F2",
      scheduledFor: "Tomorrow, 10:00 AM",
      status: "scheduled" as const,
    },
    {
      id: 3,
      title: "Industry Insights Article",
      platform: "LinkedIn",
      platformColor: "#0A66C2",
      scheduledFor: "Mar 6, 9:00 AM",
      status: "scheduled" as const,
    },
    {
      id: 4,
      title: "Flash Sale Announcement",
      platform: "Instagram",
      platformColor: "#E1306C",
      scheduledFor: "Mar 6, 2:00 PM",
      status: "scheduled" as const,
    },
  ];

  // Pending Approvals
  const pendingApprovals = [
    {
      id: 1,
      type: "Campaign",
      name: "Spring Marketing Campaign",
      submittedBy: "Sarah Chen",
      submittedAt: "2 hours ago",
      priority: "high" as const,
    },
    {
      id: 2,
      type: "Post",
      name: "New Product Launch Post",
      submittedBy: "Mike Johnson",
      submittedAt: "5 hours ago",
      priority: "medium" as const,
    },
    {
      id: 3,
      type: "Post",
      name: "Customer Testimonial",
      submittedBy: "Emily Davis",
      submittedAt: "1 day ago",
      priority: "low" as const,
    },
  ];

  // Team Activity
  const teamActivity = [
    {
      id: 1,
      user: "Sarah Chen",
      action: "Published 3 posts to Instagram",
      time: "30 min ago",
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      id: 2,
      user: "Mike Johnson",
      action: "Created new campaign: Q1 Product Launch",
      time: "1 hour ago",
      icon: Target,
      color: "text-blue-600",
    },
    {
      id: 3,
      user: "Emily Davis",
      action: "Updated brand kit with new colors",
      time: "3 hours ago",
      icon: Zap,
      color: "text-purple-600",
    },
    {
      id: 4,
      user: "Alex Kim",
      action: "Completed content approval for 5 posts",
      time: "5 hours ago",
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      id: 5,
      user: "John Doe",
      action: "Added new team member",
      time: "1 day ago",
      icon: Users,
      color: "text-blue-600",
    },
  ];

  const upcomingMilestones = [
    { title: "Q1 Campaign Launch", date: "Mar 1, 2026", status: "on-track" as const },
    { title: "Brand Refresh Completion", date: "Mar 15, 2026", status: "at-risk" as const },
    { title: "Content Audit", date: "Mar 30, 2026", status: "on-track" as const },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">
            Welcome back! Here's what's happening with your marketing.
          </p>
        </div>
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="flex h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
          <Link to="/reports">
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Reports
            </Button>
          </Link>
          <Link to="/campaigns/create">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </Link>
        </div>
      </div>

      {/* Alerts & Notifications */}
      {integrations.some((i) => i.status === "error") && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-red-900">Integration Issue Detected</h4>
              <p className="text-sm text-red-800 mt-1">
                Twitter integration has failed. Please reconnect to continue posting.
              </p>
            </div>
            <Link to="/integrations">
              <Button size="sm" variant="outline" className="border-red-300 text-red-700">
                Fix Now
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Integration Status */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Integration Health</h3>
            <p className="text-sm text-gray-600 mt-1">Real-time status of connected platforms</p>
          </div>
          <Link to="/integrations">
            <Button variant="ghost" size="sm">
              Manage <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {integrations.map((integration) => {
            const Icon = integration.icon;
            return (
              <div
                key={integration.name}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: integration.color }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {integration.status === "connected" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <h4 className="font-medium text-gray-900 mb-1">{integration.name}</h4>
                <p className="text-xs text-gray-600 mb-2">Last sync: {integration.lastSync}</p>
                {integration.status === "connected" ? (
                  <>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Posts today:</span>
                      <span className="font-semibold text-gray-900">
                        {integration.postsToday}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                      <div
                        className="bg-green-600 h-1.5 rounded-full"
                        style={{ width: `${integration.health}%` }}
                      ></div>
                    </div>
                  </>
                ) : (
                  <StatusBadge status="error">Connection Failed</StatusBadge>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Performance Trend Chart */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">Performance Trend</h3>
          <p className="text-sm text-gray-600 mt-1">
            Reach and engagement metrics over the selected period
          </p>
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

      {/* Recent Posts Performance */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Recent Posts Performance</h3>
            <p className="text-sm text-gray-600 mt-1">
              Top performing posts from the last 7 days
            </p>
          </div>
          <Link to="/reports">
            <Button variant="ghost" size="sm">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {recentPosts.map((post) => (
            <div
              key={post.id}
              className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: post.platformColor }}
              >
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-gray-900 truncate">{post.title}</h4>
                  {post.trend === "up" && (
                    <TrendingUp className="w-4 h-4 text-green-600 flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span>{post.platform}</span>
                  <span>•</span>
                  <span>{post.time}</span>
                  <span>•</span>
                  <span className="font-semibold text-blue-600">{post.engagement}% engagement</span>
                </div>
              </div>
              <div className="flex gap-4 text-sm text-gray-600">
                <div className="text-center">
                  <Eye className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                  <p className="font-semibold text-gray-900">{post.views.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <Heart className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                  <p className="font-semibold text-gray-900">{post.likes.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <MessageCircle className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                  <p className="font-semibold text-gray-900">{post.comments}</p>
                </div>
                <div className="text-center">
                  <Share2 className="w-4 h-4 mx-auto mb-1 text-gray-400" />
                  <p className="font-semibold text-gray-900">{post.shares}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Platform Comparison & Content Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Performance Bar Chart */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900">Platform Performance</h3>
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
            <h3 className="font-semibold text-gray-900">Content Type Distribution</h3>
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

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Scheduled Posts */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Upcoming Posts</h3>
            <Link to="/calendar">
              <Button variant="ghost" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingPosts.map((post) => (
              <div
                key={post.id}
                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{post.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{post.scheduledFor}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: post.platformColor }}
                  ></div>
                  <span className="text-xs text-gray-600">{post.platform}</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/calendar">
            <Button variant="outline" size="sm" className="w-full mt-4">
              View Calendar
            </Button>
          </Link>
        </Card>

        {/* Pending Approvals */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Pending Approvals</h3>
            <span className="text-xs font-semibold text-white bg-red-600 px-2 py-1 rounded-full">
              {pendingApprovals.length}
            </span>
          </div>
          <div className="space-y-3">
            {pendingApprovals.map((item) => (
              <div
                key={item.id}
                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                        {item.type}
                      </span>
                      {item.priority === "high" && (
                        <AlertCircle className="w-3 h-3 text-red-600" />
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600">
                  by {item.submittedBy} • {item.submittedAt}
                </p>
              </div>
            ))}
          </div>
          <Link to="/approvals">
            <Button variant="outline" size="sm" className="w-full mt-4">
              Review All
            </Button>
          </Link>
        </Card>

        {/* Team Activity */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Team Activity</h3>
            <Activity className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-3">
            {teamActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Icon className={`w-4 h-4 ${activity.color} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span>
                    </p>
                    <p className="text-xs text-gray-600">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Engagement Metrics Area Chart */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">Engagement Breakdown</h3>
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

      {/* Milestones */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Upcoming Milestones</h3>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcomingMilestones.map((milestone, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
            >
              <div className="mt-0.5">
                {milestone.status === "on-track" ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{milestone.title}</p>
                <p className="text-sm text-gray-600 mt-1">{milestone.date}</p>
                <StatusBadge
                  status={milestone.status === "on-track" ? "success" : "warning"}
                  className="mt-2"
                >
                  {milestone.status === "on-track" ? "On Track" : "At Risk"}
                </StatusBadge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Link to="/campaigns/create">
            <Button variant="outline" className="justify-start w-full">
              <Target className="w-4 h-4 mr-2" />
              Create Campaign
            </Button>
          </Link>
          <Link to="/calendar">
            <Button variant="outline" className="justify-start w-full">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Post
            </Button>
          </Link>
          <Link to="/approvals">
            <Button variant="outline" className="justify-start w-full">
              <CheckCircle className="w-4 h-4 mr-2" />
              Review Approvals
            </Button>
          </Link>
          <Link to="/reports">
            <Button variant="outline" className="justify-start w-full">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
