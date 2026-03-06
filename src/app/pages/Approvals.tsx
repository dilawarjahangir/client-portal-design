import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { CheckCircle, XCircle, MessageSquare, Eye } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PlatformChip } from "../components/dashboard/PlatformChip";

export function Approvals() {
  const [selectedItem, setSelectedItem] = useState<number | null>(0);
  const [comment, setComment] = useState("");

  const approvalQueue = [
    {
      id: 1,
      title: "Spring Sale Social Media Campaign",
      type: "Social Post",
      submittedBy: "Sarah Chen",
      submittedAt: "2 hours ago",
      platform: "instagram" as const,
      status: "pending" as const,
      content: "🌸 Spring into savings! Get 30% off all items this week only. Tag a friend who needs a refresh! #SpringSale #LimitedOffer",
      comments: 2,
    },
    {
      id: 2,
      title: "Product Launch Email Template",
      type: "Email Template",
      submittedBy: "Mike Johnson",
      submittedAt: "5 hours ago",
      platform: "linkedin" as const,
      status: "pending" as const,
      content: "Introducing our latest innovation: The Smart Hub Pro. Designed for modern teams, built for seamless collaboration.",
      comments: 0,
    },
    {
      id: 3,
      title: "Q1 Performance Report Graphics",
      type: "Visual Asset",
      submittedBy: "Emily Davis",
      submittedAt: "1 day ago",
      platform: "twitter" as const,
      status: "pending" as const,
      content: "Q1 Results are in! 📊 Revenue: +45% | Customer Growth: +32% | Satisfaction: 4.8/5 ⭐",
      comments: 3,
    },
    {
      id: 4,
      title: "Behind the Scenes Video",
      type: "Video Content",
      submittedBy: "Alex Kim",
      submittedAt: "1 day ago",
      platform: "tiktok" as const,
      status: "pending" as const,
      content: "Take a look behind the scenes at our product development process. From concept to creation! 🎬",
      comments: 1,
    },
  ];

  const selected = approvalQueue[selectedItem || 0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Approvals</h1>
          <p className="text-sm text-gray-600 mt-1">
            {approvalQueue.length} items waiting for your review
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Filters</Button>
          <Button variant="outline">Sort</Button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Queue List */}
        <Card className="lg:col-span-1 p-4 max-h-[800px] overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Pending Items</h3>
          <div className="space-y-3">
            {approvalQueue.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(idx)}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedItem === idx
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <PlatformChip platform={item.platform} />
                    <StatusBadge status={item.status}>Pending</StatusBadge>
                  </div>
                </div>
                <h4 className="font-medium text-gray-900 text-sm mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-600 mb-2">{item.type}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>by {item.submittedBy}</span>
                  {item.comments > 0 && (
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" />
                      <span>{item.comments}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Preview & Actions */}
        <Card className="lg:col-span-2 p-6">
          {selected && (
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <PlatformChip platform={selected.platform} />
                  <StatusBadge status={selected.status}>Pending Review</StatusBadge>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {selected.title}
                </h2>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Submitted by {selected.submittedBy}</span>
                  <span>·</span>
                  <span>{selected.submittedAt}</span>
                </div>
              </div>

              {/* Content Preview */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Content Preview</h3>
                <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                  <p className="text-gray-900">{selected.content}</p>
                </div>
                <Button variant="outline" size="sm" className="mt-3">
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Preview
                </Button>
              </div>

              {/* Comments */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Comments & Feedback
                </h3>
                <div className="space-y-3 mb-4">
                  {selected.comments > 0 ? (
                    <div className="border border-gray-200 rounded-lg p-4 bg-white">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-700">JD</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">John Doe</p>
                          <p className="text-sm text-gray-600 mt-1">
                            Looks good! Minor suggestion: consider adding a call-to-action button.
                          </p>
                          <p className="text-xs text-gray-500 mt-2">3 hours ago</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No comments yet</p>
                  )}
                </div>
                <Textarea
                  placeholder="Add your feedback or comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mb-3"
                />
                <Button variant="outline" size="sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Add Comment
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <Button className="flex-1" variant="default">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
                <Button className="flex-1" variant="destructive">
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
                <Button variant="outline">Request Changes</Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
