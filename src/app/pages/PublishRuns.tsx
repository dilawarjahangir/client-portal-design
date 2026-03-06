import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { RefreshCw, AlertCircle, CheckCircle, Clock, Eye } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PlatformChip } from "../components/dashboard/PlatformChip";

export function PublishRuns() {
  const publishRuns = [
    {
      id: "RUN-2026-156",
      content: "Spring Sale Social Media Campaign",
      platform: "instagram" as const,
      scheduledTime: "Feb 23, 2026 10:00 AM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to Instagram at 10:00:02 AM",
    },
    {
      id: "RUN-2026-155",
      content: "Product Feature Highlight",
      platform: "linkedin" as const,
      scheduledTime: "Feb 23, 2026 9:00 AM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to LinkedIn at 9:00:15 AM",
    },
    {
      id: "RUN-2026-154",
      content: "Weekly Newsletter",
      platform: "twitter" as const,
      scheduledTime: "Feb 22, 2026 2:00 PM",
      status: "error" as const,
      attempts: 3,
      logs: "Error: API rate limit exceeded. Retried 3 times. Last attempt at 2:45 PM.",
      errorReason: "API Rate Limit Exceeded",
    },
    {
      id: "RUN-2026-153",
      content: "Behind the Scenes Video",
      platform: "tiktok" as const,
      scheduledTime: "Feb 22, 2026 11:00 AM",
      status: "pending" as const,
      attempts: 0,
      logs: "Scheduled for execution",
    },
    {
      id: "RUN-2026-152",
      content: "Customer Testimonial",
      platform: "facebook" as const,
      scheduledTime: "Feb 21, 2026 4:00 PM",
      status: "success" as const,
      attempts: 1,
      logs: "Successfully published to Facebook at 4:00:08 PM",
    },
  ];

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

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Total Runs</p>
          <p className="text-2xl font-semibold text-gray-900">156</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Successful</p>
          <p className="text-2xl font-semibold text-green-600">142</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Failed</p>
          <p className="text-2xl font-semibold text-red-600">8</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Pending</p>
          <p className="text-2xl font-semibold text-orange-600">6</p>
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
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Platform</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Scheduled Time</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Attempts</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {publishRuns.map((run) => (
                <tr key={run.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-gray-900">{run.id}</span>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-sm text-gray-900">{run.content}</p>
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
                    <span className="text-sm text-gray-700">{run.attempts}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Logs
                      </Button>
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
      {publishRuns.some((run) => run.status === "error") && (
        <Card className="p-6 border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-red-900 mb-2">Recent Failures</h3>
              {publishRuns
                .filter((run) => run.status === "error")
                .map((run) => (
                  <div key={run.id} className="mb-3 last:mb-0">
                    <p className="text-sm font-medium text-red-900">{run.id}: {run.content}</p>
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
