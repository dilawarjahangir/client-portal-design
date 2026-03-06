import { useState } from "react";
import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { RefreshCw, AlertCircle, CheckCircle, Clock, Eye, ExternalLink, Filter } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PlatformChip } from "../components/dashboard/PlatformChip";

export function PublishRuns() {
  const [selectedCampaign, setSelectedCampaign] = useState<string>("all");

  const campaigns = [
    { id: "all", name: "All Campaigns" },
    { id: "campaign-1", name: "Product Marketing Q1" },
    { id: "campaign-2", name: "Upcoming Event Promo" },
    { id: "campaign-3", name: "Brand Awareness Campaign" },
    { id: "campaign-4", name: "Content Marketing Series" },
  ];

  const publishRuns = [
    {
      id: "RUN-2026-156",
      content: "Premium Wireless Headphones Launch",
      platform: "instagram" as const,
      scheduledTime: "Mar 4, 2026 10:00 AM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to Instagram at 10:00:02 AM",
      campaign: "campaign-1",
      campaignName: "Product Marketing Q1",
      publishedPostId: "POST-001",
    },
    {
      id: "RUN-2026-155",
      content: "Annual Tech Conference 2026",
      platform: "facebook" as const,
      scheduledTime: "Mar 3, 2026 2:05 PM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to Facebook at 2:05:08 PM",
      campaign: "campaign-2",
      campaignName: "Upcoming Event Promo",
      publishedPostId: "POST-002",
    },
    {
      id: "RUN-2026-154",
      content: "Spring Collection Preview",
      platform: "twitter" as const,
      scheduledTime: "Mar 2, 2026 2:00 PM",
      status: "error" as const,
      attempts: 3,
      logs: "Error: API rate limit exceeded. Retried 3 times. Last attempt at 2:45 PM.",
      errorReason: "API Rate Limit Exceeded",
      campaign: "campaign-3",
      campaignName: "Brand Awareness Campaign",
      publishedPostId: null,
    },
    {
      id: "RUN-2026-153",
      content: "Customer Success Story - Tech Startup",
      platform: "linkedin" as const,
      scheduledTime: "Mar 1, 2026 11:00 AM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to LinkedIn at 11:00:12 AM",
      campaign: "campaign-1",
      campaignName: "Product Marketing Q1",
      publishedPostId: "POST-004",
    },
    {
      id: "RUN-2026-152",
      content: "Weekly Tips: Maximizing Productivity",
      platform: "instagram" as const,
      scheduledTime: "Feb 28, 2026 3:00 PM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to Instagram at 3:00:18 PM",
      campaign: "campaign-4",
      campaignName: "Content Marketing Series",
      publishedPostId: "POST-005",
    },
    {
      id: "RUN-2026-151",
      content: "Product Comparison Guide",
      platform: "facebook" as const,
      scheduledTime: "Feb 27, 2026 9:00 AM",
      status: "pending" as const,
      attempts: 0,
      logs: "Scheduled for execution",
      campaign: "campaign-1",
      campaignName: "Product Marketing Q1",
      publishedPostId: null,
    },
    {
      id: "RUN-2026-150",
      content: "Industry Insights Report",
      platform: "linkedin" as const,
      scheduledTime: "Feb 26, 2026 1:00 PM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to LinkedIn at 1:00:05 PM",
      campaign: "campaign-3",
      campaignName: "Brand Awareness Campaign",
      publishedPostId: "POST-003",
    },
  ];

  const filteredRuns =
    selectedCampaign === "all"
      ? publishRuns
      : publishRuns.filter((run) => run.campaign === selectedCampaign);

  const stats = {
    total: filteredRuns.length,
    successful: filteredRuns.filter((r) => r.status === "success").length,
    failed: filteredRuns.filter((r) => r.status === "error").length,
    pending: filteredRuns.filter((r) => r.status === "pending").length,
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case "pending":
        return <Clock className="w-5 h-5 text-orange-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Publish Runs</h1>
          <p className="text-sm text-gray-600 mt-1">
            Monitor and manage your scheduled content publications
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Campaign Filter */}
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-gray-600" />
          <select
            value={selectedCampaign}
            onChange={(e) => setSelectedCampaign(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {campaigns.map((campaign) => (
              <option key={campaign.id} value={campaign.id}>
                {campaign.name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Total Runs</p>
          <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Successful</p>
          <p className="text-2xl font-semibold text-green-600">{stats.successful}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Failed</p>
          <p className="text-2xl font-semibold text-red-600">{stats.failed}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Pending</p>
          <p className="text-2xl font-semibold text-orange-600">{stats.pending}</p>
        </Card>
      </div>

      {/* Runs Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Run ID</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Content</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Campaign</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Platform</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                  Scheduled Time
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRuns.map((run) => (
                <tr key={run.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-gray-900">{run.id}</span>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-sm text-gray-900">{run.content}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-gray-600">{run.campaignName}</span>
                  </td>
                  <td className="py-3 px-4">
                    <PlatformChip platform={run.platform} />
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700">{run.scheduledTime}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(run.status)}
                      <StatusBadge status={run.status}>
                        {run.status === "success" && "Success"}
                        {run.status === "error" && "Failed"}
                        {run.status === "pending" && "Pending"}
                      </StatusBadge>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Logs
                      </Button>
                      {run.status === "success" && run.publishedPostId && (
                        <Link to={`/published-contents/${run.publishedPostId}`}>
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View Post
                          </Button>
                        </Link>
                      )}
                      {run.status === "error" && (
                        <Button variant="outline" size="sm">
                          <RefreshCw className="w-4 h-4 mr-1" />
                          Retry
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Error Details */}
      {filteredRuns.some((run) => run.status === "error") && (
        <Card className="p-6 border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-red-900 mb-2">Recent Failures</h3>
              {filteredRuns
                .filter((run) => run.status === "error")
                .map((run) => (
                  <div key={run.id} className="mb-3 last:mb-0">
                    <p className="text-sm font-medium text-red-900">
                      {run.id}: {run.content}
                    </p>
                    <p className="text-sm text-red-700">{run.errorReason}</p>
                    <p className="text-xs text-red-600 mt-1">{run.logs}</p>
                  </div>
                ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
