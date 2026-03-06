import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Checkbox } from "../components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Settings,
  BarChart3,
  Activity,
  Clock,
  AlertTriangle,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Users,
  TrendingUp,
  TrendingDown,
  Zap,
  Key,
  Globe,
  Shield,
  Link as LinkIcon,
  Plus,
  Search,
  Filter,
  Download,
  ExternalLink,
  ChevronRight,
  X,
  Info,
  Copy,
  Check,
  Wifi,
  WifiOff,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Slack,
  Code,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { useSnackbar } from "notistack";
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
} from "recharts";

interface Integration {
  id: string;
  name: string;
  icon: any;
  color: string;
  status: "connected" | "error" | "disconnected";
  account?: string;
  connectedAt?: string;
  lastSync?: string;
  error?: string;
  category: "social" | "email" | "communication" | "analytics";
  stats?: {
    totalPosts?: number;
    reach?: number;
    engagement?: number;
    followers?: number;
    apiCalls?: number;
    quota?: number;
  };
}

export function Integrations() {
  const { enqueueSnackbar } = useSnackbar();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "connected" | "available">("all");
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showLogsModal, setShowLogsModal] = useState(false);
  const [showWebhooksModal, setShowWebhooksModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const integrations: Integration[] = [
    {
      id: "instagram",
      name: "Instagram Business",
      icon: Instagram,
      color: "#E1306C",
      status: "connected",
      account: "@acmemarketingco",
      connectedAt: "Jan 15, 2026",
      lastSync: "2 hours ago",
      category: "social",
      stats: {
        totalPosts: 89,
        reach: 856000,
        engagement: 58400,
        followers: 45200,
        apiCalls: 2340,
        quota: 5000,
      },
    },
    {
      id: "facebook",
      name: "Facebook Pages",
      icon: Facebook,
      color: "#1877F2",
      status: "connected",
      account: "Acme Marketing Co.",
      connectedAt: "Jan 15, 2026",
      lastSync: "2 hours ago",
      category: "social",
      stats: {
        totalPosts: 76,
        reach: 632000,
        engagement: 42800,
        followers: 38900,
        apiCalls: 1890,
        quota: 5000,
      },
    },
    {
      id: "linkedin",
      name: "LinkedIn Company",
      icon: Linkedin,
      color: "#0A66C2",
      status: "connected",
      account: "Acme Marketing Co.",
      connectedAt: "Jan 15, 2026",
      lastSync: "3 hours ago",
      category: "social",
      stats: {
        totalPosts: 54,
        reach: 428000,
        engagement: 28900,
        followers: 22100,
        apiCalls: 1230,
        quota: 5000,
      },
    },
    {
      id: "twitter",
      name: "Twitter / X",
      icon: Twitter,
      color: "#1DA1F2",
      status: "error",
      account: "@acmemarketingco",
      connectedAt: "Jan 15, 2026",
      lastSync: "Failed",
      error: "Authentication expired. Please reconnect.",
      category: "social",
      stats: {
        totalPosts: 123,
        reach: 540000,
        engagement: 15500,
        followers: 19800,
        apiCalls: 0,
        quota: 5000,
      },
    },
    {
      id: "youtube",
      name: "YouTube Channel",
      icon: Youtube,
      color: "#FF0000",
      status: "disconnected",
      category: "social",
    },
    {
      id: "email",
      name: "Email Marketing",
      icon: Mail,
      color: "#EA4335",
      status: "connected",
      account: "marketing@acme.com",
      connectedAt: "Feb 1, 2026",
      lastSync: "1 hour ago",
      category: "email",
      stats: {
        apiCalls: 890,
        quota: 10000,
      },
    },
    {
      id: "slack",
      name: "Slack Workspace",
      icon: Slack,
      color: "#4A154B",
      status: "connected",
      account: "acme-marketing",
      connectedAt: "Jan 20, 2026",
      lastSync: "30 mins ago",
      category: "communication",
      stats: {
        apiCalls: 456,
        quota: 2000,
      },
    },
    {
      id: "analytics",
      name: "Google Analytics",
      icon: BarChart3,
      color: "#F9AB00",
      status: "connected",
      account: "UA-123456789-1",
      connectedAt: "Jan 15, 2026",
      lastSync: "1 hour ago",
      category: "analytics",
      stats: {
        apiCalls: 3450,
        quota: 10000,
      },
    },
  ];

  const activityLogs = [
    {
      id: 1,
      integration: "Instagram Business",
      action: "Post Published",
      status: "success",
      timestamp: "2 hours ago",
      details: "Published: Premium Wireless Headphones Launch",
    },
    {
      id: 2,
      integration: "Facebook Pages",
      action: "Post Scheduled",
      status: "success",
      timestamp: "3 hours ago",
      details: "Scheduled for: Mar 5, 2026 at 10:00 AM",
    },
    {
      id: 3,
      integration: "Twitter / X",
      action: "Sync Failed",
      status: "error",
      timestamp: "5 hours ago",
      details: "Authentication token expired",
    },
    {
      id: 4,
      integration: "LinkedIn Company",
      action: "Engagement Synced",
      status: "success",
      timestamp: "6 hours ago",
      details: "Synced 234 new engagements",
    },
    {
      id: 5,
      integration: "Email Marketing",
      action: "Campaign Sent",
      status: "success",
      timestamp: "1 day ago",
      details: "Sent to 5,432 subscribers",
    },
  ];

  const webhooks = [
    {
      id: 1,
      name: "Post Published",
      url: "https://api.acme.com/webhooks/post-published",
      events: ["post.published", "post.scheduled"],
      status: "active",
      lastTriggered: "2 hours ago",
    },
    {
      id: 2,
      name: "Engagement Alert",
      url: "https://api.acme.com/webhooks/engagement",
      events: ["engagement.threshold"],
      status: "active",
      lastTriggered: "1 day ago",
    },
    {
      id: 3,
      name: "Error Notifications",
      url: "https://api.acme.com/webhooks/errors",
      events: ["integration.error", "sync.failed"],
      status: "paused",
      lastTriggered: "3 days ago",
    },
  ];

  const apiUsageData = [
    { date: "Feb 28", calls: 450 },
    { date: "Mar 1", calls: 580 },
    { date: "Mar 2", calls: 520 },
    { date: "Mar 3", calls: 690 },
    { date: "Mar 4", calls: 610 },
  ];

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "connected" && integration.status === "connected") ||
      (activeTab === "available" && integration.status === "disconnected");
    return matchesSearch && matchesTab;
  });

  const handleSync = (integration: Integration) => {
    enqueueSnackbar(`Syncing ${integration.name}...`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setTimeout(() => {
      enqueueSnackbar(`${integration.name} synced successfully!`, {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }, 1500);
  };

  const handleDisconnect = (integration: Integration) => {
    enqueueSnackbar(`${integration.name} disconnected`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleConnect = (integration: Integration) => {
    enqueueSnackbar(`Connecting to ${integration.name}...`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setTimeout(() => {
      enqueueSnackbar(`${integration.name} connected successfully!`, {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }, 1500);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    enqueueSnackbar(`${label} copied to clipboard`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const connectedCount = integrations.filter((i) => i.status === "connected").length;
  const errorCount = integrations.filter((i) => i.status === "error").length;
  const totalApiCalls = integrations
    .filter((i) => i.status === "connected")
    .reduce((sum, i) => sum + (i.stats?.apiCalls || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Integrations</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage your connected accounts and platforms
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowWebhooksModal(true)}>
            <Zap className="w-4 h-4 mr-2" />
            Webhooks
          </Button>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Integration
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">Connected</span>
            <Wifi className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{connectedCount}</p>
          <p className="text-sm text-gray-500 mt-1">Active integrations</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">API Calls</span>
            <Activity className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalApiCalls.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Last 30 days</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">Issues</span>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{errorCount}</p>
          <p className="text-sm text-gray-500 mt-1">Requiring attention</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">Webhooks</span>
            <Zap className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{webhooks.length}</p>
          <p className="text-sm text-gray-500 mt-1">Active webhooks</p>
        </Card>
      </div>

      {/* Search and Tabs */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search integrations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={activeTab === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("all")}
          >
            All
          </Button>
          <Button
            variant={activeTab === "connected" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("connected")}
          >
            Connected
          </Button>
          <Button
            variant={activeTab === "available" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("available")}
          >
            Available
          </Button>
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => {
          const Icon = integration.icon;
          return (
            <Card key={integration.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: integration.color }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{integration.name}</h3>
                    {integration.account && (
                      <p className="text-sm text-gray-600">{integration.account}</p>
                    )}
                  </div>
                </div>
                {integration.status === "connected" && (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
                {integration.status === "error" && (
                  <AlertCircle className="w-5 h-5 text-red-600" />
                )}
              </div>

              <div className="mb-4">
                <StatusBadge
                  status={
                    integration.status === "connected"
                      ? "success"
                      : integration.status === "error"
                      ? "error"
                      : "inactive"
                  }
                >
                  {integration.status === "connected" && "Connected"}
                  {integration.status === "error" && "Connection Error"}
                  {integration.status === "disconnected" && "Not Connected"}
                </StatusBadge>
              </div>

              {integration.status === "connected" && integration.stats && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg space-y-2">
                  {integration.stats.reach !== undefined && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Reach</span>
                      <span className="font-semibold text-gray-900">
                        {integration.stats.reach.toLocaleString()}
                      </span>
                    </div>
                  )}
                  {integration.stats.engagement !== undefined && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Engagement</span>
                      <span className="font-semibold text-gray-900">
                        {integration.stats.engagement.toLocaleString()}
                      </span>
                    </div>
                  )}
                  {integration.stats.apiCalls !== undefined && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">API Calls</span>
                      <span className="font-semibold text-gray-900">
                        {integration.stats.apiCalls} / {integration.stats.quota}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {integration.status === "connected" && (
                <div className="text-xs text-gray-600 mb-4 space-y-1">
                  <p>Connected: {integration.connectedAt}</p>
                  <p>Last sync: {integration.lastSync}</p>
                </div>
              )}

              {integration.status === "error" && (
                <div className="text-xs text-red-600 mb-4 p-2 bg-red-50 rounded">
                  <p>{integration.error}</p>
                </div>
              )}

              <div className="flex gap-2">
                {integration.status === "connected" && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedIntegration(integration);
                        setShowStatsModal(true);
                      }}
                    >
                      <BarChart3 className="w-4 h-4 mr-1" />
                      Stats
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedIntegration(integration);
                        setShowConfigModal(true);
                      }}
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                  </>
                )}
                {integration.status === "error" && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleConnect(integration)}
                  >
                    Reconnect
                  </Button>
                )}
                {integration.status === "disconnected" && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleConnect(integration)}
                  >
                    Connect
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Activity Logs Section */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-600 mt-1">Latest integration events and actions</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLogsModal(true)}
          >
            View All Logs
          </Button>
        </div>
        <div className="divide-y divide-gray-200">
          {activityLogs.slice(0, 5).map((log) => (
            <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">{log.integration}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{log.action}</span>
                  </div>
                  <p className="text-xs text-gray-500">{log.details}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">{log.timestamp}</span>
                  {log.status === "success" ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-600" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* API Usage Overview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-gray-900">API Usage (Last 5 Days)</h3>
            <p className="text-sm text-gray-600 mt-1">Monitor your API call consumption</p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={apiUsageData}>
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
            <Bar dataKey="calls" fill="#3B82F6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Stats Modal */}
      <Dialog open={showStatsModal} onOpenChange={setShowStatsModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedIntegration && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = selectedIntegration.icon;
                    return (
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: selectedIntegration.color }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    );
                  })()}
                  <div>
                    <DialogTitle>{selectedIntegration.name} Analytics</DialogTitle>
                    <DialogDescription>
                      Performance metrics and detailed statistics
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {/* Key Metrics */}
                {selectedIntegration.stats && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedIntegration.stats.totalPosts !== undefined && (
                      <Card className="p-4">
                        <p className="text-sm text-gray-600 mb-1">Total Posts</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {selectedIntegration.stats.totalPosts}
                        </p>
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          +12% this month
                        </p>
                      </Card>
                    )}
                    {selectedIntegration.stats.reach !== undefined && (
                      <Card className="p-4">
                        <p className="text-sm text-gray-600 mb-1">Total Reach</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {selectedIntegration.stats.reach.toLocaleString()}
                        </p>
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          +15% this month
                        </p>
                      </Card>
                    )}
                    {selectedIntegration.stats.engagement !== undefined && (
                      <Card className="p-4">
                        <p className="text-sm text-gray-600 mb-1">Engagement</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {selectedIntegration.stats.engagement.toLocaleString()}
                        </p>
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          +8% this month
                        </p>
                      </Card>
                    )}
                    {selectedIntegration.stats.followers !== undefined && (
                      <Card className="p-4">
                        <p className="text-sm text-gray-600 mb-1">Followers</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {selectedIntegration.stats.followers.toLocaleString()}
                        </p>
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          +5% this month
                        </p>
                      </Card>
                    )}
                  </div>
                )}

                {/* Engagement Trend */}
                <Card className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-4">Engagement Trend</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart
                      data={[
                        { date: "Feb 28", engagement: 3200 },
                        { date: "Mar 1", engagement: 3800 },
                        { date: "Mar 2", engagement: 3500 },
                        { date: "Mar 3", engagement: 4200 },
                        { date: "Mar 4", engagement: 4000 },
                      ]}
                    >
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
                      <Line
                        type="monotone"
                        dataKey="engagement"
                        stroke={selectedIntegration.color}
                        strokeWidth={2}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>

                {/* API Usage */}
                {selectedIntegration.stats?.apiCalls !== undefined && (
                  <Card className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-4">API Usage</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">API Calls Used</span>
                          <span className="text-sm font-semibold text-gray-900">
                            {selectedIntegration.stats.apiCalls} /{" "}
                            {selectedIntegration.stats.quota}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${
                                (selectedIntegration.stats.apiCalls /
                                  (selectedIntegration.stats.quota || 1)) *
                                100
                              }%`,
                              backgroundColor: selectedIntegration.color,
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pt-2">
                        <div>
                          <p className="text-xs text-gray-600">Today</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {Math.floor(selectedIntegration.stats.apiCalls / 30)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">This Week</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {Math.floor(selectedIntegration.stats.apiCalls / 4)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">This Month</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {selectedIntegration.stats.apiCalls}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                )}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setShowStatsModal(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Configuration Modal */}
      <Dialog open={showConfigModal} onOpenChange={setShowConfigModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedIntegration && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = selectedIntegration.icon;
                    return (
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: selectedIntegration.color }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    );
                  })()}
                  <div>
                    <DialogTitle>{selectedIntegration.name} Settings</DialogTitle>
                    <DialogDescription>
                      Configure integration settings and preferences
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {/* Connection Info */}
                <Card className="p-4 bg-gray-50">
                  <h4 className="font-semibold text-gray-900 mb-3">Connection Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account:</span>
                      <span className="font-medium text-gray-900">
                        {selectedIntegration.account}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Connected:</span>
                      <span className="font-medium text-gray-900">
                        {selectedIntegration.connectedAt}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Sync:</span>
                      <span className="font-medium text-gray-900">
                        {selectedIntegration.lastSync}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <StatusBadge status="success">Active</StatusBadge>
                    </div>
                  </div>
                </Card>

                {/* API Credentials */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    API Credentials
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="api-key">API Key</Label>
                      <div className="flex gap-2 mt-1">
                        <Input
                          id="api-key"
                          value="sk_live_••••••••••••••••••••1234"
                          readOnly
                          className="flex-1"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            copyToClipboard("sk_live_1234567890abcdef", "API Key")
                          }
                        >
                          {copiedKey === "API Key" ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="client-id">Client ID</Label>
                      <div className="flex gap-2 mt-1">
                        <Input
                          id="client-id"
                          value="cli_••••••••••••5678"
                          readOnly
                          className="flex-1"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => copyToClipboard("cli_abcdef5678", "Client ID")}
                        >
                          {copiedKey === "Client ID" ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sync Settings */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Sync Settings
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Auto-sync</Label>
                        <p className="text-xs text-gray-500">
                          Automatically sync data every hour
                        </p>
                      </div>
                      <Checkbox defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Real-time updates</Label>
                        <p className="text-xs text-gray-500">
                          Push updates immediately when available
                        </p>
                      </div>
                      <Checkbox defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Sync historical data</Label>
                        <p className="text-xs text-gray-500">Include past 90 days of data</p>
                      </div>
                      <Checkbox />
                    </div>
                  </div>
                </div>

                {/* Permissions */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Permissions
                  </h4>
                  <div className="space-y-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">Granted Permissions:</p>
                    <ul className="text-xs text-blue-800 space-y-1 ml-4">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" />
                        Read posts and media
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" />
                        Publish content
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" />
                        Read insights and analytics
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" />
                        Manage comments and replies
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Danger Zone */}
                <div>
                  <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Danger Zone
                  </h4>
                  <div className="p-4 border-2 border-red-200 rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Disconnect Integration
                        </p>
                        <p className="text-xs text-gray-500">
                          This will stop all syncing and remove access
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-red-300 text-red-600 hover:bg-red-50"
                        onClick={() => {
                          handleDisconnect(selectedIntegration);
                          setShowConfigModal(false);
                        }}
                      >
                        Disconnect
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setShowConfigModal(false)}>
                  Cancel
                </Button>
                <Button onClick={() => handleSync(selectedIntegration!)}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Sync Now
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Webhooks Modal */}
      <Dialog open={showWebhooksModal} onOpenChange={setShowWebhooksModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>Webhooks</DialogTitle>
                <DialogDescription>
                  Manage webhook endpoints and event subscriptions
                </DialogDescription>
              </div>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Webhook
              </Button>
            </div>
          </DialogHeader>

          <div className="space-y-4">
            {webhooks.map((webhook) => (
              <Card key={webhook.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{webhook.name}</h4>
                      <StatusBadge status={webhook.status === "active" ? "success" : "inactive"}>
                        {webhook.status}
                      </StatusBadge>
                    </div>
                    <p className="text-sm text-gray-600 font-mono">{webhook.url}</p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1">Events:</p>
                    <div className="flex flex-wrap gap-1">
                      {webhook.events.map((event) => (
                        <span
                          key={event}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                        >
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Last triggered: {webhook.lastTriggered}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowWebhooksModal(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Logs Modal */}
      <Dialog open={showLogsModal} onOpenChange={setShowLogsModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Activity Logs</DialogTitle>
            <DialogDescription>Complete history of integration events</DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {activityLogs.map((log) => (
              <Card key={log.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900">{log.integration}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{log.action}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{log.details}</p>
                    <p className="text-xs text-gray-400">{log.timestamp}</p>
                  </div>
                  {log.status === "success" ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </Card>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogsModal(false)}>
              Close
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export Logs
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Integration Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Integration</DialogTitle>
            <DialogDescription>
              Connect a new platform or service to your account
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search integrations..." className="pl-10" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {integrations
                .filter((i) => i.status === "disconnected")
                .map((integration) => {
                  const Icon = integration.icon;
                  return (
                    <Card
                      key={integration.id}
                      className="p-4 cursor-pointer hover:border-blue-500 transition-colors"
                      onClick={() => {
                        handleConnect(integration);
                        setShowAddModal(false);
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: integration.color }}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{integration.name}</h4>
                          <p className="text-xs text-gray-500 capitalize">{integration.category}</p>
                        </div>
                      </div>
                      <Button size="sm" className="w-full">
                        Connect
                      </Button>
                    </Card>
                  );
                })}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
