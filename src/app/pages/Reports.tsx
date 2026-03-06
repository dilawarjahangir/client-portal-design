import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Download, TrendingUp, Eye, Heart, Share2, Users } from "lucide-react";
import { KPICard } from "../components/dashboard/KPICard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { PlatformChip } from "../components/dashboard/PlatformChip";

export function Reports() {
  const kpis = [
    { title: "Total Impressions", value: "2.4M", change: 12.5, icon: Eye, trend: "up" as const },
    { title: "Total Engagement", value: "156K", change: 8.3, icon: Heart, trend: "up" as const },
    { title: "Total Shares", value: "12.3K", change: -3.2, icon: Share2, trend: "down" as const },
    { title: "New Followers", value: "8.9K", change: 15.7, icon: Users, trend: "up" as const },
  ];

  const engagementData = [
    { date: "Feb 15", impressions: 180000, engagement: 8500, shares: 450 },
    { date: "Feb 16", impressions: 210000, engagement: 9200, shares: 520 },
    { date: "Feb 17", impressions: 195000, engagement: 8800, shares: 480 },
    { date: "Feb 18", impressions: 225000, engagement: 10500, shares: 610 },
    { date: "Feb 19", impressions: 240000, engagement: 11200, shares: 650 },
    { date: "Feb 20", impressions: 235000, engagement: 10800, shares: 590 },
    { date: "Feb 21", impressions: 260000, engagement: 12400, shares: 720 },
    { date: "Feb 22", impressions: 275000, engagement: 13100, shares: 780 },
    { date: "Feb 23", impressions: 290000, engagement: 14200, shares: 820 },
  ];

  const platformData = [
    { platform: "Instagram", posts: 45, reach: 850000, engagement: 42000 },
    { platform: "LinkedIn", posts: 32, reach: 620000, engagement: 28000 },
    { platform: "Facebook", posts: 28, reach: 480000, engagement: 18500 },
    { platform: "Twitter", posts: 38, reach: 350000, engagement: 15200 },
    { platform: "TikTok", posts: 18, reach: 420000, engagement: 38000 },
  ];

  const topContent = [
    {
      title: "Spring Sale Announcement Video",
      platform: "instagram" as const,
      impressions: "125K",
      engagement: "8.2K",
      engagementRate: "6.56%",
      date: "Feb 18, 2026",
    },
    {
      title: "Product Feature Highlight Carousel",
      platform: "linkedin" as const,
      impressions: "98K",
      engagement: "6.5K",
      engagementRate: "6.63%",
      date: "Feb 20, 2026",
    },
    {
      title: "Customer Success Story",
      platform: "facebook" as const,
      impressions: "87K",
      engagement: "5.8K",
      engagementRate: "6.67%",
      date: "Feb 19, 2026",
    },
    {
      title: "Behind the Scenes TikTok",
      platform: "tiktok" as const,
      impressions: "156K",
      engagement: "12.4K",
      engagementRate: "7.95%",
      date: "Feb 21, 2026",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-600 mt-1">Performance metrics for the last 30 days</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Engagement Trend Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Engagement Trends</h3>
            <p className="text-sm text-gray-600">Daily performance over the last 9 days</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">7 Days</Button>
            <Button variant="outline" size="sm">30 Days</Button>
            <Button variant="outline" size="sm">90 Days</Button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={engagementData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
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
              dataKey="impressions"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Impressions"
            />
            <Line
              type="monotone"
              dataKey="engagement"
              stroke="#10b981"
              strokeWidth={2}
              name="Engagement"
            />
            <Line
              type="monotone"
              dataKey="shares"
              stroke="#f59e0b"
              strokeWidth={2}
              name="Shares"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Platform Performance */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Platform Performance</h3>
          <p className="text-sm text-gray-600">Comparison across all platforms</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={platformData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="platform" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar dataKey="reach" fill="#3b82f6" name="Reach" />
            <Bar dataKey="engagement" fill="#10b981" name="Engagement" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Top Performing Content */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Performing Content</h3>
          <p className="text-sm text-gray-600">Best performing posts in the last 30 days</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Content</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Platform</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Impressions</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Engagement</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Eng. Rate</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {topContent.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <p className="text-sm font-medium text-gray-900">{item.title}</p>
                  </td>
                  <td className="py-3 px-4">
                    <PlatformChip platform={item.platform} />
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-900">{item.impressions}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-900">{item.engagement}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">
                        {item.engagementRate}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-600">{item.date}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
