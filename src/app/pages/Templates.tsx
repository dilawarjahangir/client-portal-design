import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Plus, Search, Eye, Copy, Edit, Trash2 } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { EmptyState } from "../components/dashboard/EmptyState";

export function Templates() {
  const templates = [
    {
      id: 1,
      name: "Product Launch Announcement",
      category: "Social Media",
      platform: "Multi-platform",
      usageCount: 24,
      lastUsed: "2 days ago",
      status: "active" as const,
    },
    {
      id: 2,
      name: "Weekly Newsletter",
      category: "Email",
      platform: "Email",
      usageCount: 48,
      lastUsed: "1 day ago",
      status: "active" as const,
    },
    {
      id: 3,
      name: "Customer Testimonial Post",
      category: "Social Media",
      platform: "Instagram, Facebook",
      usageCount: 15,
      lastUsed: "5 days ago",
      status: "active" as const,
    },
    {
      id: 4,
      name: "Behind the Scenes",
      category: "Video",
      platform: "TikTok, Instagram",
      usageCount: 8,
      lastUsed: "1 week ago",
      status: "draft" as const,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Templates</h1>
          <p className="text-sm text-gray-600 mt-1">Create and manage reusable content templates</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search templates..." className="pl-10" />
          </div>
          <Button variant="outline">All Categories</Button>
          <Button variant="outline">All Platforms</Button>
        </div>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card key={template.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <StatusBadge status={template.status}>
                {template.status === "active" ? "Active" : "Draft"}
              </StatusBadge>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {template.name}
            </h3>
            <div className="space-y-2 mb-4 text-sm text-gray-600">
              <p>Category: {template.category}</p>
              <p>Platform: {template.platform}</p>
              <p>Used {template.usageCount} times</p>
              <p className="text-xs">Last used: {template.lastUsed}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button variant="outline" size="icon" size="sm">
                <Copy className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" size="sm">
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" size="sm">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
