import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Download,
  TrendingUp,
  TrendingDown,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Users,
  Calendar,
  Target,
  DollarSign,
  Activity,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Clock,
  Filter,
  RefreshCw,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Zap,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { useSnackbar } from "notistack";

export function Reports() {
  const { enqueueSnackbar } = useSnackbar();
  const [activeTab, setActiveTab] = useState<
    "overview" | "platforms" | "content" | "audience" | "campaigns" | "engagement" | "posts"
  >("overview");
  
  // Date Range States
  const [startDate, setStartDate] = useState("2026-02-01");
  const [endDate, setEndDate] = useState("2026-03-04");
  const [showDateModal, setShowDateModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Sorting and filtering
  const [sortColumn, setSortColumn] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Mock Data for Overview
  const overviewMetrics = {
    totalReach: 2456789,
    reachChange: 15.3,
    totalEngagement: 145678,
    engagementChange: 8.7,
    totalPosts: 342,
    postsChange: 12.1,
    avgEngagementRate: 6.8,
    rateChange: -2.3,
  };

  // Engagement Over Time
  const engagementOverTime = [
    { date: "Feb 3", views: 45000, likes: 3200, comments: 890, shares: 450 },
    { date: "Feb 10", views: 52000, likes: 3800, comments: 1020, shares: 520 },
    { date: "Feb 17", views: 48000, likes: 3500, comments: 950, shares: 480 },
    { date: "Feb 24", views: 61000, likes: 4200, comments: 1150, shares: 610 },
    { date: "Mar 2", views: 58000, likes: 4000, comments: 1080, shares: 580 },
  ];

  // Platform Performance with status
  const platformPerformance = [
    {
      platform: "Instagram",
      icon: Instagram,
      color: "#E1306C",
      status: "connected" as const,
      posts: 89,
      reach: 856000,
      engagement: 58400,
      rate: 6.8,
      followers: 45200,
      growth: 8.5,
      lastSync: "2 hours ago",
      health: 98,
    },
    {
      platform: "Facebook",
      icon: Facebook,
      color: "#1877F2",
      status: "connected" as const,
      posts: 76,
      reach: 632000,
      engagement: 42800,
      rate: 6.8,
      followers: 38900,
      growth: 5.2,
      lastSync: "2 hours ago",
      health: 95,
    },
    {
      platform: "LinkedIn",
      icon: Linkedin,
      color: "#0A66C2",
      status: "connected" as const,
      posts: 54,
      reach: 428000,
      engagement: 28900,
      rate: 6.8,
      followers: 22100,
      growth: 12.3,
      lastSync: "3 hours ago",
      health: 92,
    },
    {
      platform: "Twitter",
      icon: Twitter,
      color: "#1DA1F2",
      status: "error" as const,
      posts: 123,
      reach: 540000,
      engagement: 15500,
      rate: 2.9,
      followers: 19800,
      growth: 3.1,
      lastSync: "Failed",
      health: 0,
    },
  ];

  // Platform Distribution (Pie Chart)
  const platformDistribution = [
    { name: "Instagram", value: 35, color: "#E1306C" },
    { name: "Facebook", value: 28, color: "#1877F2" },
    { name: "LinkedIn", value: 22, color: "#0A66C2" },
    { name: "Twitter", value: 15, color: "#1DA1F2" },
  ];

  // Detailed Posts Insights
  const detailedPosts = [
    {
      id: 1,
      title: "Premium Wireless Headphones Launch",
      platform: "Instagram",
      platformColor: "#E1306C",
      date: "Mar 4, 2026",
      time: "2:00 PM",
      views: 12500,
      likes: 890,
      comments: 67,
      shares: 45,
      saves: 234,
      clicks: 456,
      engagement: 8.02,
      reach: 11800,
      impressions: 15600,
      status: "published" as const,
    },
    {
      id: 2,
      title: "Customer Success Story",
      platform: "LinkedIn",
      platformColor: "#0A66C2",
      date: "Mar 1, 2026",
      time: "10:00 AM",
      views: 18900,
      likes: 1560,
      comments: 203,
      shares: 145,
      saves: 432,
      clicks: 890,
      engagement: 10.1,
      reach: 17200,
      impressions: 21500,
      status: "published" as const,
    },
    {
      id: 3,
      title: "Spring Collection Announcement",
      platform: "Instagram",
      platformColor: "#E1306C",
      date: "Mar 2, 2026",
      time: "3:30 PM",
      views: 15600,
      likes: 1240,
      comments: 92,
      shares: 78,
      saves: 345,
      clicks: 567,
      engagement: 9.04,
      reach: 14500,
      impressions: 18200,
      status: "published" as const,
    },
    {
      id: 4,
      title: "Tech Conference Promotion",
      platform: "Facebook",
      platformColor: "#1877F2",
      date: "Mar 3, 2026",
      time: "11:00 AM",
      views: 11200,
      likes: 780,
      comments: 68,
      shares: 52,
      saves: 189,
      clicks: 390,
      engagement: 8.04,
      reach: 10400,
      impressions: 13100,
      status: "published" as const,
    },
    {
      id: 5,
      title: "Weekly Productivity Tips",
      platform: "Twitter",
      platformColor: "#1DA1F2",
      date: "Feb 28, 2026",
      time: "9:00 AM",
      views: 8400,
      likes: 590,
      comments: 34,
      shares: 28,
      saves: 67,
      clicks: 234,
      engagement: 7.76,
      reach: 7900,
      impressions: 9800,
      status: "published" as const,
    },
    {
      id: 6,
      title: "Behind the Scenes Video",
      platform: "Instagram",
      platformColor: "#E1306C",
      date: "Feb 27, 2026",
      time: "5:00 PM",
      views: 19800,
      likes: 1680,
      comments: 145,
      shares: 112,
      saves: 456,
      clicks: 789,
      engagement: 11.3,
      reach: 18200,
      impressions: 23400,
      status: "published" as const,
    },
    {
      id: 7,
      title: "Industry Report 2026",
      platform: "LinkedIn",
      platformColor: "#0A66C2",
      date: "Feb 25, 2026",
      time: "8:30 AM",
      views: 22400,
      likes: 2100,
      comments: 312,
      shares: 289,
      saves: 678,
      clicks: 1340,
      engagement: 12.5,
      reach: 20800,
      impressions: 26700,
      status: "published" as const,
    },
    {
      id: 8,
      title: "Flash Sale Alert",
      platform: "Facebook",
      platformColor: "#1877F2",
      date: "Feb 24, 2026",
      time: "12:00 PM",
      views: 9800,
      likes: 645,
      comments: 45,
      shares: 34,
      saves: 123,
      clicks: 567,
      engagement: 7.2,
      reach: 9200,
      impressions: 11500,
      status: "published" as const,
    },
    {
      id: 9,
      title: "Team Spotlight Series",
      platform: "Instagram",
      platformColor: "#E1306C",
      date: "Feb 23, 2026",
      time: "4:00 PM",
      views: 10200,
      likes: 890,
      comments: 78,
      shares: 56,
      saves: 234,
      clicks: 345,
      engagement: 8.8,
      reach: 9700,
      impressions: 12100,
      status: "published" as const,
    },
    {
      id: 10,
      title: "Q1 Goals and Vision",
      platform: "LinkedIn",
      platformColor: "#0A66C2",
      date: "Feb 22, 2026",
      time: "9:00 AM",
      views: 16700,
      likes: 1420,
      comments: 189,
      shares: 156,
      saves: 456,
      clicks: 890,
      engagement: 9.9,
      reach: 15800,
      impressions: 19900,
      status: "published" as const,
    },
  ];

  // Content Performance
  const topPosts = detailedPosts.slice(0, 5);

  // Audience Demographics
  const audienceByAge = [
    { age: "18-24", count: 12500 },
    { age: "25-34", count: 28900 },
    { age: "35-44", count: 22100 },
    { age: "45-54", count: 15600 },
    { age: "55+", count: 8300 },
  ];

  const audienceByLocation = [
    { location: "United States", count: 32500, percentage: 37 },
    { location: "United Kingdom", count: 18900, percentage: 22 },
    { location: "Canada", count: 12400, percentage: 14 },
    { location: "Australia", count: 9800, percentage: 11 },
    { location: "Germany", count: 7200, percentage: 8 },
    { location: "Others", count: 6600, percentage: 8 },
  ];

  // Campaign Performance
  const campaignMetrics = [
    {
      id: 1,
      name: "Product Marketing Q1",
      status: "active" as const,
      startDate: "Feb 15, 2026",
      endDate: "Mar 31, 2026",
      posts: 24,
      reach: 145600,
      engagement: 9870,
      conversions: 456,
      roi: 285,
      budget: 5000,
      spent: 3200,
    },
    {
      id: 2,
      name: "Brand Awareness Campaign",
      status: "active" as const,
      startDate: "Mar 1, 2026",
      endDate: "Apr 15, 2026",
      posts: 12,
      reach: 98400,
      engagement: 6720,
      conversions: 234,
      roi: 198,
      budget: 3500,
      spent: 1800,
    },
    {
      id: 3,
      name: "Upcoming Event Promo",
      status: "scheduled" as const,
      startDate: "Mar 5, 2026",
      endDate: "Mar 20, 2026",
      posts: 0,
      reach: 0,
      engagement: 0,
      conversions: 0,
      roi: 0,
      budget: 2500,
      spent: 0,
    },
    {
      id: 4,
      name: "Holiday Season Campaign",
      status: "completed" as const,
      startDate: "Dec 1, 2025",
      endDate: "Dec 31, 2025",
      posts: 45,
      reach: 342000,
      engagement: 28900,
      conversions: 1234,
      roi: 456,
      budget: 8000,
      spent: 7800,
    },
  ];

  // Engagement Metrics Detail
  const engagementByType = [
    { type: "Likes", count: 58400, change: 8.5 },
    { type: "Comments", count: 12890, change: 12.3 },
    { type: "Shares", count: 8670, change: 5.7 },
    { type: "Saves", count: 4560, change: 15.2 },
    { type: "Clicks", count: 23400, change: -3.2 },
  ];

  const bestPostingTimes = [
    { time: "9-10 AM", engagement: 8.5, posts: 45 },
    { time: "12-1 PM", engagement: 7.2, posts: 38 },
    { time: "3-4 PM", engagement: 6.8, posts: 42 },
    { time: "6-7 PM", engagement: 9.1, posts: 52 },
    { time: "8-9 PM", engagement: 7.9, posts: 39 },
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);
    enqueueSnackbar(`Generating ${activeTab} report...`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });

    setTimeout(() => {
      setIsGenerating(false);
      enqueueSnackbar(`${activeTab} report generated successfully!`, {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }, 2000);
  };

  const handleExport = (reportType: string, format: string) => {
    enqueueSnackbar(`Exporting ${reportType} as ${format.toUpperCase()}...`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });

    setTimeout(() => {
      enqueueSnackbar(`${reportType} report downloaded successfully!`, {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }, 1500);
  };

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("desc");
    }
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (sortColumn !== column) return <ChevronDown className="w-4 h-4 text-gray-400" />;
    return sortDirection === "asc" ? (
      <ChevronUp className="w-4 h-4 text-blue-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-600" />
    );
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Activity },
    { id: "platforms", label: "Platforms", icon: Zap },
    { id: "posts", label: "Post Insights", icon: FileText },
    { id: "content", label: "Content", icon: Eye },
    { id: "audience", label: "Audience", icon: Users },
    { id: "campaigns", label: "Campaigns", icon: Target },
    { id: "engagement", label: "Engagement", icon: Heart },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Analytics & Reports</h1>
          <p className="text-sm text-gray-600 mt-1">
            Comprehensive insights into your marketing performance
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowDateModal(true)}>
            <Calendar className="w-4 h-4 mr-2" />
            {startDate} to {endDate}
          </Button>
          <Button variant="outline" onClick={handleGenerateReport} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Generate Report
              </>
            )}
          </Button>
          <Button onClick={() => handleExport(activeTab, "csv")}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Reach</span>
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">
                {overviewMetrics.totalReach.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">
                  +{overviewMetrics.reachChange}% from last period
                </span>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Engagement</span>
                <Heart className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">
                {overviewMetrics.totalEngagement.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">
                  +{overviewMetrics.engagementChange}% from last period
                </span>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Posts</span>
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{overviewMetrics.totalPosts}</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">
                  +{overviewMetrics.postsChange}% from last period
                </span>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Avg. Engagement Rate</span>
                <Activity className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">
                {overviewMetrics.avgEngagementRate}%
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-600">
                  {overviewMetrics.rateChange}% from last period
                </span>
              </div>
            </Card>
          </div>

          {/* Engagement Over Time Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Engagement Over Time</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Views, likes, comments, and shares trend
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleExport("engagement-trend", "csv")}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={engagementOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" stroke="#6B7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6B7280" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="views"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  name="Views"
                />
                <Line
                  type="monotone"
                  dataKey="likes"
                  stroke="#EF4444"
                  strokeWidth={2}
                  name="Likes"
                />
                <Line
                  type="monotone"
                  dataKey="comments"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  name="Comments"
                />
                <Line
                  type="monotone"
                  dataKey="shares"
                  stroke="#10B981"
                  strokeWidth={2}
                  name="Shares"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Platform Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Platform Distribution</h3>
                  <p className="text-sm text-gray-600 mt-1">Posts by platform</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={platformDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {platformDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Top Performing Posts</h3>
                  <p className="text-sm text-gray-600 mt-1">Highest engagement this period</p>
                </div>
              </div>
              <div className="space-y-3">
                {topPosts.slice(0, 5).map((post, index) => (
                  <div
                    key={post.id}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{post.title}</p>
                      <p className="text-xs text-gray-600">
                        {post.platform} • {post.engagement}% engagement
                      </p>
                    </div>
                    <TrendingUp className="w-4 h-4 text-green-600 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Platforms Tab */}
      {activeTab === "platforms" && (
        <div className="space-y-6">
          {/* Platform Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platformPerformance.map((platform) => {
              const Icon = platform.icon;
              return (
                <Card key={platform.platform} className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: platform.color }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {platform.status === "connected" ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{platform.platform}</h3>
                  <p className="text-xs text-gray-600 mb-3">Last sync: {platform.lastSync}</p>
                  
                  {platform.status === "connected" ? (
                    <>
                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Health</span>
                          <span className="font-semibold text-gray-900">{platform.health}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: `${platform.health}%` }}
                          ></div>
                        </div>
                      </div>
                      <StatusBadge status="success">Active</StatusBadge>
                    </>
                  ) : (
                    <StatusBadge status="error">Disconnected</StatusBadge>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Platform Performance Table */}
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Platform Performance Details</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Comprehensive metrics for each platform
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleExport("platform-performance", "xlsx")}>
                <Download className="w-4 h-4 mr-2" />
                Export Table
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Platform
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("posts")}>
                      <div className="flex items-center gap-1">
                        Posts <SortIcon column="posts" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("reach")}>
                      <div className="flex items-center gap-1">
                        Reach <SortIcon column="reach" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("engagement")}>
                      <div className="flex items-center gap-1">
                        Engagement <SortIcon column="engagement" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("rate")}>
                      <div className="flex items-center gap-1">
                        Rate <SortIcon column="rate" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("followers")}>
                      <div className="flex items-center gap-1">
                        Followers <SortIcon column="followers" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("growth")}>
                      <div className="flex items-center gap-1">
                        Growth <SortIcon column="growth" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {platformPerformance.map((platform) => {
                    const Icon = platform.icon;
                    return (
                      <tr key={platform.platform} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: platform.color }}
                            >
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-medium text-gray-900">{platform.platform}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-900">{platform.posts}</td>
                        <td className="py-3 px-4 text-sm text-gray-900">
                          {platform.reach.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-900">
                          {platform.engagement.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-900">{platform.rate}%</td>
                        <td className="py-3 px-4 text-sm text-gray-900">
                          {platform.followers.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-green-600">+{platform.growth}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={platform.status === "connected" ? "success" : "error"}>
                            {platform.status === "connected" ? "Connected" : "Error"}
                          </StatusBadge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Platform Comparison Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Platform Comparison</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Engagement rate and reach across platforms
                </p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={platformPerformance.filter(p => p.status === "connected")}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="platform" stroke="#6B7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6B7280" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="reach" fill="#3B82F6" name="Reach" radius={[8, 8, 0, 0]} />
                <Bar dataKey="engagement" fill="#10B981" name="Engagement" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {/* Post Insights Tab */}
      {activeTab === "posts" && (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Detailed Post Insights</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Comprehensive metrics for all published posts
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleExport("post-insights", "xlsx")}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Post
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("date")}>
                      <div className="flex items-center gap-1">
                        Date <SortIcon column="date" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("views")}>
                      <div className="flex items-center gap-1">
                        Views <SortIcon column="views" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("likes")}>
                      <div className="flex items-center gap-1">
                        Likes <SortIcon column="likes" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("comments")}>
                      <div className="flex items-center gap-1">
                        Comments <SortIcon column="comments" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("shares")}>
                      <div className="flex items-center gap-1">
                        Shares <SortIcon column="shares" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("clicks")}>
                      <div className="flex items-center gap-1">
                        Clicks <SortIcon column="clicks" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("engagement")}>
                      <div className="flex items-center gap-1">
                        Engagement <SortIcon column="engagement" />
                      </div>
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4 cursor-pointer" onClick={() => handleSort("reach")}>
                      <div className="flex items-center gap-1">
                        Reach <SortIcon column="reach" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {detailedPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: post.platformColor }}
                          ></div>
                          <div className="min-w-0">
                            <p className="font-medium text-gray-900 truncate">{post.title}</p>
                            <p className="text-xs text-gray-600">{post.platform}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-gray-900">{post.date}</p>
                          <p className="text-xs text-gray-600">{post.time}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {post.views.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {post.likes.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{post.comments}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{post.shares}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{post.clicks}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-blue-600">{post.engagement}%</span>
                          <TrendingUp className="w-3 h-3 text-green-600" />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {post.reach.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Post Performance Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Average Metrics Per Post</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-gray-700">Average Views</span>
                  </div>
                  <span className="font-semibold text-gray-900">14,560</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-red-600" />
                    <span className="text-sm text-gray-700">Average Likes</span>
                  </div>
                  <span className="font-semibold text-gray-900">1,189</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-purple-600" />
                    <span className="text-sm text-gray-700">Average Comments</span>
                  </div>
                  <span className="font-semibold text-gray-900">128</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-orange-600" />
                    <span className="text-sm text-gray-700">Average Engagement</span>
                  </div>
                  <span className="font-semibold text-blue-600">9.2%</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Best Posting Times</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={bestPostingTimes}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="time" stroke="#6B7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6B7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="engagement" fill="#8B5CF6" name="Engagement Rate" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>
      )}

      {/* Content Tab */}
      {activeTab === "content" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Top Performing Content</h3>
                  <p className="text-sm text-gray-600 mt-1">Posts with highest engagement</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExport("top-posts", "pdf")}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
              <div className="space-y-3">
                {topPosts.map((post, index) => (
                  <div
                    key={post.id}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{post.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-600">{post.platform}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-600">{post.date}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-blue-600">{post.engagement}%</p>
                      <p className="text-xs text-gray-600">{post.views.toLocaleString()} views</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Content Type Performance</h3>
                  <p className="text-sm text-gray-600 mt-1">Engagement by content type</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { type: "Video", engagement: 12.5, posts: 45, color: "#8B5CF6" },
                  { type: "Image Posts", engagement: 9.2, posts: 89, color: "#3B82F6" },
                  { type: "Carousel", engagement: 8.8, posts: 34, color: "#10B981" },
                  { type: "Stories", engagement: 7.1, posts: 67, color: "#F59E0B" },
                  { type: "Text Only", engagement: 5.4, posts: 23, color: "#6B7280" },
                ].map((item) => (
                  <div key={item.type}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">{item.type}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-600">{item.posts} posts</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {item.engagement}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${(item.engagement / 12.5) * 100}%`,
                          backgroundColor: item.color,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Audience Tab */}
      {activeTab === "audience" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Audience by Age</h3>
                  <p className="text-sm text-gray-600 mt-1">Demographic breakdown</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExport("audience-age", "csv")}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={audienceByAge}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="age" stroke="#6B7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6B7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="#3B82F6" name="Followers" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Audience by Location</h3>
                  <p className="text-sm text-gray-600 mt-1">Geographic distribution</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExport("audience-location", "csv")}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
              <div className="space-y-3">
                {audienceByLocation.map((location, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">{location.location}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">
                          {location.count.toLocaleString()}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          {location.percentage}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${location.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Campaigns Tab */}
      {activeTab === "campaigns" && (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Campaign Performance</h3>
                <p className="text-sm text-gray-600 mt-1">
                  ROI and metrics for all campaigns
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleExport("campaign-performance", "xlsx")}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Campaign
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Status
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Duration
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Posts
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Reach
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Engagement
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Conversions
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Budget
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      ROI
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {campaignMetrics.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-900">{campaign.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          status={
                            campaign.status === "active"
                              ? "success"
                              : campaign.status === "scheduled"
                              ? "warning"
                              : "inactive"
                          }
                        >
                          {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                        </StatusBadge>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-gray-900">{campaign.startDate}</p>
                          <p className="text-xs text-gray-600">to {campaign.endDate}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{campaign.posts}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {campaign.reach.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {campaign.engagement.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{campaign.conversions}</td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-gray-900">
                            ${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}
                          </p>
                          <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                            <div
                              className="bg-blue-600 h-1 rounded-full"
                              style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {campaign.roi > 0 ? (
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-green-600">{campaign.roi}%</span>
                            <TrendingUp className="w-4 h-4 text-green-600" />
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">N/A</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Engagement Tab */}
      {activeTab === "engagement" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {engagementByType.map((item) => (
              <Card key={item.type} className="p-6">
                <p className="text-sm text-gray-600 mb-2">{item.type}</p>
                <p className="text-2xl font-bold text-gray-900">{item.count.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  {item.change >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  )}
                  <span
                    className={`text-sm ${
                      item.change >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {item.change >= 0 ? "+" : ""}
                    {item.change}%
                  </span>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Engagement Breakdown</h3>
                  <p className="text-sm text-gray-600 mt-1">Distribution by type</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={engagementByType}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {engagementByType.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={["#3B82F6", "#EF4444", "#10B981", "#8B5CF6", "#F59E0B"][index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Best Posting Times</h3>
                  <p className="text-sm text-gray-600 mt-1">Optimal times for engagement</p>
                </div>
              </div>
              <div className="space-y-4">
                {bestPostingTimes.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-xs">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.time}</p>
                        <p className="text-xs text-gray-600">{item.posts} posts</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-blue-600">{item.engagement}%</p>
                      <p className="text-xs text-gray-600">engagement</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Date Range Modal */}
      <Dialog open={showDateModal} onOpenChange={setShowDateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Date Range</DialogTitle>
            <DialogDescription>
              Choose the date range for your report analysis
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-900 mb-2">Quick Select:</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStartDate("2026-02-27");
                    setEndDate("2026-03-04");
                  }}
                >
                  Last 7 Days
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStartDate("2026-02-04");
                    setEndDate("2026-03-04");
                  }}
                >
                  Last 30 Days
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStartDate("2025-12-04");
                    setEndDate("2026-03-04");
                  }}
                >
                  Last 90 Days
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStartDate("2026-03-01");
                    setEndDate("2026-03-04");
                  }}
                >
                  This Month
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDateModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowDateModal(false);
                handleGenerateReport();
              }}
            >
              Apply & Generate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
