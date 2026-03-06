import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";

export function Integrations() {
  const integrations = [
    {
      name: "Instagram Business",
      icon: "📷",
      status: "connected" as const,
      account: "@acmemarketingco",
      connectedAt: "Jan 15, 2026",
      lastSync: "2 hours ago",
    },
    {
      name: "Facebook Pages",
      icon: "📘",
      status: "connected" as const,
      account: "Acme Marketing Co.",
      connectedAt: "Jan 15, 2026",
      lastSync: "2 hours ago",
    },
    {
      name: "LinkedIn Company",
      icon: "💼",
      status: "connected" as const,
      account: "Acme Marketing Co.",
      connectedAt: "Jan 15, 2026",
      lastSync: "3 hours ago",
    },
    {
      name: "Twitter / X",
      icon: "🐦",
      status: "error" as const,
      account: "@acmemarketingco",
      connectedAt: "Jan 15, 2026",
      lastSync: "Failed",
      error: "Authentication expired. Please reconnect.",
    },
    {
      name: "TikTok Business",
      icon: "🎵",
      status: "connected" as const,
      account: "@acmemarketingco",
      connectedAt: "Feb 1, 2026",
      lastSync: "1 hour ago",
    },
    {
      name: "YouTube Channel",
      icon: "▶️",
      status: "disconnected" as const,
      account: null,
      connectedAt: null,
      lastSync: null,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Integrations</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage your connected accounts and platforms
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                  {integration.icon}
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

            {integration.status === "connected" && (
              <div className="text-xs text-gray-600 mb-4 space-y-1">
                <p>Connected: {integration.connectedAt}</p>
                <p>Last sync: {integration.lastSync}</p>
              </div>
            )}

            {integration.status === "error" && (
              <div className="text-xs text-red-600 mb-4">
                <p>{integration.error}</p>
              </div>
            )}

            <div className="flex gap-2">
              {integration.status === "connected" && (
                <>
                  <Button variant="outline" size="sm" className="flex-1">
                    <RefreshCw className="w-4 h-4 mr-1" />
                    Sync
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Disconnect
                  </Button>
                </>
              )}
              {integration.status === "error" && (
                <Button variant="default" size="sm" className="flex-1">
                  Reconnect
                </Button>
              )}
              {integration.status === "disconnected" && (
                <Button variant="default" size="sm" className="flex-1">
                  Connect
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
