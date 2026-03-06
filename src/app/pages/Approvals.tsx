import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  Eye, 
  Megaphone, 
  FileText,
  Calendar,
  User,
  Clock,
  Target,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PlatformChip } from "../components/dashboard/PlatformChip";
import { useSnackbar } from "notistack";

export function Approvals() {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedItem, setSelectedItem] = useState<number | null>(0);
  const [comment, setComment] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "campaigns" | "posts">("all");

  const approvalQueue = [
    {
      id: 1,
      itemType: "campaign" as const,
      title: "Product Marketing Q1",
      submittedBy: "Sarah Chen",
      submittedAt: "2 hours ago",
      status: "pending" as const,
      template: "Product Marketing",
      schedule: "2 posts per week",
      duration: "Mar 10 - Apr 10",
      platforms: ["instagram", "facebook", "linkedin"],
      content: "We're launching our new Premium Wireless Headphones. Target audience is tech professionals aged 25-45. Key benefits include 30-hour battery life, active noise cancellation, and premium sound quality. Special launch pricing available for early adopters with 20% discount.",
      image: "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      comments: 0,
    },
    {
      id: 2,
      itemType: "post" as const,
      title: "Spring Sale Social Media Post",
      submittedBy: "Mike Johnson",
      submittedAt: "5 hours ago",
      platform: "instagram" as const,
      status: "pending" as const,
      content: "🌸 Spring into savings! Get 30% off all items this week only. Tag a friend who needs a refresh! #SpringSale #LimitedOffer",
      image: "https://images.unsplash.com/photo-1768289222419-255b80c65259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBmYXNoaW9uJTIwY29sbGVjdGlvbiUyMGFwcGFyZWx8ZW58MXx8fHwxNzcyNjM0OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      comments: 2,
      scheduledFor: "Mar 8, 2026 at 10:00 AM",
    },
    {
      id: 3,
      itemType: "campaign" as const,
      title: "Upcoming Event Promo",
      submittedBy: "Emily Davis",
      submittedAt: "1 day ago",
      status: "pending" as const,
      template: "Upcoming Event",
      schedule: "3 posts per week",
      duration: "Mar 5 - May 15",
      platforms: ["instagram", "facebook", "twitter", "linkedin"],
      content: "Our annual tech conference is happening on May 15th, 2026. We want to create weekly social media posts leading up to the event. The event will feature 20+ speakers covering AI, cloud computing, and cybersecurity. Early bird tickets available now.",
      image: "https://images.unsplash.com/photo-1760386129113-6e20e3b59731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjYzNDgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      comments: 1,
    },
    {
      id: 4,
      itemType: "post" as const,
      title: "Customer Success Story",
      submittedBy: "Alex Kim",
      submittedAt: "1 day ago",
      platform: "linkedin" as const,
      status: "pending" as const,
      content: "💼 How TechStart Inc. increased productivity by 40% using our platform. Read their success story and discover the power of automation in modern business workflows. Link in comments.",
      image: "https://images.unsplash.com/photo-1575671883877-71e6519c7570?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHRlc3RpbW9uaWFsJTIwYnVzaW5lc3MlMjBzdWNjZXNzfGVufDF8fHx8MTc3MjYzNTAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      comments: 0,
      scheduledFor: "Mar 7, 2026 at 11:00 AM",
    },
    {
      id: 5,
      itemType: "campaign" as const,
      title: "Brand Awareness Campaign",
      submittedBy: "Jessica Park",
      submittedAt: "2 days ago",
      status: "pending" as const,
      template: "Brand Awareness",
      schedule: "1 post per day",
      duration: "Mar 1 - Mar 31",
      platforms: ["instagram", "facebook"],
      content: "Build brand recognition and reach new audiences with our Spring Collection. Focusing on sustainable fashion and eco-friendly materials. Target demographic: environmentally conscious consumers aged 18-35.",
      image: "https://images.unsplash.com/photo-1768289222419-255b80c65259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBmYXNoaW9uJTIwY29sbGVjdGlvbiUyMGFwcGFyZWx8ZW58MXx8fHwxNzcyNjM0OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      comments: 3,
    },
    {
      id: 6,
      itemType: "post" as const,
      title: "Weekend Recipe Post",
      submittedBy: "Tom Martinez",
      submittedAt: "3 days ago",
      platform: "facebook" as const,
      status: "pending" as const,
      content: "🍳 Weekend Brunch Ideas! Try our chef's favorite avocado toast recipe. Fresh ingredients, simple steps, delicious results. Tag us in your creations! #BrunchGoals #FoodieLife",
      image: "https://images.unsplash.com/photo-1672636401225-ec3d4025a4af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjByZXN0YXVyYW50JTIwZGlzaHxlbnwxfHx8fDE3NzI2MzU2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      comments: 1,
      scheduledFor: "Mar 6, 2026 at 9:00 AM",
    },
  ];

  const filteredQueue = approvalQueue.filter((item) => {
    if (activeTab === "campaigns") return item.itemType === "campaign";
    if (activeTab === "posts") return item.itemType === "post";
    return true;
  });

  const selected = filteredQueue[selectedItem || 0];

  const handleApprove = () => {
    enqueueSnackbar(`${selected.itemType === 'campaign' ? 'Campaign' : 'Post'} approved successfully!`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setComment("");
  };

  const handleReject = () => {
    if (!comment.trim()) {
      enqueueSnackbar("Please provide a reason for rejection", {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }
    enqueueSnackbar(`${selected.itemType === 'campaign' ? 'Campaign' : 'Post'} rejected with feedback`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setComment("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Approvals</h1>
          <p className="text-sm text-gray-600 mt-1">
            {filteredQueue.length} items waiting for your review
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Filters</Button>
          <Button variant="outline">Sort</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "all"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          All ({approvalQueue.length})
        </button>
        <button
          onClick={() => setActiveTab("campaigns")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "campaigns"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Campaigns ({approvalQueue.filter(i => i.itemType === "campaign").length})
        </button>
        <button
          onClick={() => setActiveTab("posts")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "posts"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Posts ({approvalQueue.filter(i => i.itemType === "post").length})
        </button>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Queue List */}
        <Card className="lg:col-span-1 p-4 max-h-[800px] overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Pending Items</h3>
          <div className="space-y-3">
            {filteredQueue.map((item, idx) => (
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
                    {item.itemType === "campaign" ? (
                      <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                        <Megaphone className="w-4 h-4 text-purple-600" />
                      </div>
                    ) : (
                      <PlatformChip platform={item.platform!} />
                    )}
                    <StatusBadge status={item.status}>Pending</StatusBadge>
                  </div>
                </div>
                <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.content}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {item.submittedBy}
                  </div>
                  <span>{item.submittedAt}</span>
                </div>
                {item.comments > 0 && (
                  <div className="flex items-center gap-1 mt-2 text-xs text-blue-600">
                    <MessageSquare className="w-3 h-3" />
                    {item.comments} comment{item.comments > 1 ? "s" : ""}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Preview Panel */}
        <Card className="lg:col-span-2 p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  {selected.itemType === "campaign" ? (
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Megaphone className="w-5 h-5 text-purple-600" />
                    </div>
                  ) : (
                    <PlatformChip platform={selected.platform!} size="lg" />
                  )}
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{selected.title}</h2>
                    <p className="text-sm text-gray-500">
                      Submitted by {selected.submittedBy} • {selected.submittedAt}
                    </p>
                  </div>
                </div>
              </div>
              <StatusBadge status={selected.status}>
                {selected.status.charAt(0).toUpperCase() + selected.status.slice(1)}
              </StatusBadge>
            </div>

            {/* Campaign or Post Details */}
            {selected.itemType === "campaign" ? (
              <>
                {/* Campaign Metadata */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Template</p>
                    <p className="text-sm font-medium text-gray-900">{selected.template}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Schedule</p>
                    <p className="text-sm font-medium text-gray-900">{selected.schedule}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Duration</p>
                    <p className="text-sm font-medium text-gray-900">{selected.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Platforms</p>
                    <div className="flex gap-1">
                      {selected.platforms?.map((platform) => (
                        <PlatformChip key={platform} platform={platform as any} size="sm" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Campaign Image */}
                {selected.image && (
                  <div>
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="w-full max-h-80 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Campaign Content */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Campaign Details</h3>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {selected.content}
                  </p>
                </div>
              </>
            ) : (
              <>
                {/* Post Scheduling */}
                {selected.scheduledFor && (
                  <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-blue-600 font-medium">Scheduled For</p>
                      <p className="text-sm text-blue-900">{selected.scheduledFor}</p>
                    </div>
                  </div>
                )}

                {/* Post Image */}
                {selected.image && (
                  <div>
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="w-full max-h-96 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Post Content */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Post Content</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {selected.content}
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Comments Section */}
            <div>
              <Label htmlFor="comment" className="text-sm font-semibold text-gray-900 mb-2 block">
                Add Comment or Feedback
              </Label>
              <Textarea
                id="comment"
                placeholder="Provide feedback or request changes..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handleReject}
                className="flex-1"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Request Changes
              </Button>
              <Button
                onClick={handleApprove}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Label({ children, htmlFor, className = "" }: { children: React.ReactNode; htmlFor?: string; className?: string }) {
  return (
    <label htmlFor={htmlFor} className={className}>
      {children}
    </label>
  );
}
