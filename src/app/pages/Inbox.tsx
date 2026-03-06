import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import {
  Search,
  Send,
  Star,
  Archive,
  Trash2,
  Clock,
  Filter,
  MoreVertical,
  MessageSquare,
  Users,
  Tag,
  Paperclip,
  Image as ImageIcon,
  Smile,
  ChevronDown,
  Check,
  X,
  Flag,
  Mail,
  MailOpen,
  Inbox as InboxIcon,
  AlertCircle,
  RefreshCw,
  User,
  Calendar,
  ExternalLink,
  ThumbsUp,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Info,
  Plus,
} from "lucide-react";
import { Input } from "../components/ui/input";
import { PlatformChip } from "../components/dashboard/PlatformChip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Checkbox } from "../components/ui/checkbox";
import { useSnackbar } from "notistack";

type Platform = "instagram" | "facebook" | "twitter" | "linkedin" | "tiktok" | "youtube";

// All inbox threads with realistic data
const allThreads = [
  {
    id: 1,
    sender: "Jessica Martinez",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    platform: "instagram" as Platform,
    subject: "Question about your Spring Sale",
    preview: "Hi! I'm interested in the spring sale. Do you offer international shipping?",
    time: "10 min ago",
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    unread: true,
    starred: false,
    archived: false,
    flagged: false,
    tags: ["sales", "inquiry"],
    messageCount: 3,
    postReference: "Spring Sale Announcement",
    sentiment: "positive" as const,
  },
  {
    id: 2,
    sender: "David Park",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    platform: "facebook" as Platform,
    subject: "Product inquiry - Smart Hub Pro",
    preview: "I saw your recent post about the Smart Hub Pro. Can you tell me more about...",
    time: "2 hours ago",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unread: true,
    starred: true,
    archived: false,
    flagged: true,
    tags: ["product", "urgent"],
    messageCount: 2,
    postReference: "Product Feature Highlight",
    sentiment: "neutral" as const,
  },
  {
    id: 3,
    sender: "Amanda Foster",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    platform: "twitter" as Platform,
    subject: "Collaboration opportunity",
    preview: "We'd love to collaborate with your brand on an upcoming campaign...",
    time: "5 hours ago",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    unread: false,
    starred: false,
    archived: false,
    flagged: false,
    tags: ["partnership", "collaboration"],
    messageCount: 5,
    postReference: "Mid-Month Campaign Push",
    sentiment: "positive" as const,
  },
  {
    id: 4,
    sender: "Robert Chen",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    platform: "linkedin" as Platform,
    subject: "Partnership proposal",
    preview: "I represent a B2B marketing firm and would like to discuss potential...",
    time: "1 day ago",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    unread: false,
    starred: false,
    archived: false,
    flagged: false,
    tags: ["b2b", "partnership"],
    messageCount: 1,
    postReference: "Industry News Commentary",
    sentiment: "neutral" as const,
  },
  {
    id: 5,
    sender: "Emily Watson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    platform: "tiktok" as Platform,
    subject: "Love your content! 🔥",
    preview: "Your recent video was amazing! Can you do a tutorial on...",
    time: "2 days ago",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    unread: false,
    starred: true,
    archived: false,
    flagged: false,
    tags: ["fan", "request"],
    messageCount: 4,
    postReference: "Behind the Scenes Video",
    sentiment: "positive" as const,
  },
  {
    id: 6,
    sender: "Michael Brown",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    platform: "youtube" as Platform,
    subject: "Sponsorship opportunity",
    preview: "Hi, I work with brands looking to sponsor content creators...",
    time: "3 days ago",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    unread: false,
    starred: false,
    archived: false,
    flagged: false,
    tags: ["sponsorship", "business"],
    messageCount: 2,
    postReference: "Product Tutorial",
    sentiment: "neutral" as const,
  },
  {
    id: 7,
    sender: "Sarah Kim",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
    platform: "instagram" as Platform,
    subject: "Customer complaint",
    preview: "I'm disappointed with the product quality. Expected better for the price...",
    time: "3 days ago",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    unread: false,
    starred: false,
    archived: false,
    flagged: true,
    tags: ["complaint", "urgent"],
    messageCount: 6,
    postReference: "User Generated Content",
    sentiment: "negative" as const,
  },
  {
    id: 8,
    sender: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100",
    platform: "facebook" as Platform,
    subject: "Event invitation question",
    preview: "Is the upcoming event open to the public? Would love to attend!",
    time: "4 days ago",
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    unread: false,
    starred: false,
    archived: false,
    flagged: false,
    tags: ["event", "inquiry"],
    messageCount: 1,
    postReference: "Team Spotlight",
    sentiment: "positive" as const,
  },
];

// Conversation messages for each thread
const conversationData: Record<number, any[]> = {
  1: [
    {
      id: 1,
      from: "Jessica Martinez",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      content: "Hi! I'm interested in the spring sale. Do you offer international shipping?",
      time: "10:05 AM",
      isClient: true,
      reactions: { like: 1 },
    },
    {
      id: 2,
      from: "You",
      content:
        "Hi Jessica! Thank you for your interest. Yes, we do offer international shipping to most countries.",
      time: "10:12 AM",
      isClient: false,
    },
    {
      id: 3,
      from: "Jessica Martinez",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      content: "Great! What are the shipping costs to Canada?",
      time: "10:15 AM",
      isClient: true,
    },
  ],
  2: [
    {
      id: 1,
      from: "David Park",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      content:
        "I saw your recent post about the Smart Hub Pro. Can you tell me more about its compatibility with existing systems?",
      time: "8:30 AM",
      isClient: true,
    },
    {
      id: 2,
      from: "You",
      content:
        "Hi David! The Smart Hub Pro is compatible with most major smart home systems. What system are you currently using?",
      time: "9:15 AM",
      isClient: false,
    },
  ],
};

export function Inbox() {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedThread, setSelectedThread] = useState<number | null>(0);
  const [replyText, setReplyText] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "unread" | "starred" | "flagged" | "archived">(
    "all"
  );
  const [platformFilter, setPlatformFilter] = useState<Platform | "all">("all");
  const [showMessageDetail, setShowMessageDetail] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showTagsModal, setShowTagsModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [threads, setThreads] = useState(allThreads);

  // Filter threads based on active filters
  const filteredThreads = threads.filter((thread) => {
    // Filter by tab
    if (filterTab === "unread" && !thread.unread) return false;
    if (filterTab === "starred" && !thread.starred) return false;
    if (filterTab === "flagged" && !thread.flagged) return false;
    if (filterTab === "archived" && !thread.archived) return false;

    // Filter by platform
    if (platformFilter !== "all" && thread.platform !== platformFilter) return false;

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        thread.sender.toLowerCase().includes(query) ||
        thread.subject.toLowerCase().includes(query) ||
        thread.preview.toLowerCase().includes(query)
      );
    }

    return true;
  });

  const selectedThreadData = selectedThread !== null ? threads[selectedThread] : null;
  const conversationMessages = selectedThreadData
    ? conversationData[selectedThreadData.id] || []
    : [];

  const suggestedReplies = {
    1: [
      "Shipping to Canada starts at $15 for standard delivery (5-7 business days).",
      "Let me check our shipping rates for Canada and get back to you shortly.",
      "We offer free shipping on orders over $100 to Canada!",
    ],
    2: [
      "The Smart Hub Pro works with Google Home, Alexa, and HomeKit. Which one do you use?",
      "I'd be happy to help! Can you tell me which smart home platform you're using?",
      "Great question! Our Smart Hub Pro supports all major platforms. Let me send you our compatibility guide.",
    ],
  };

  const currentSuggestedReplies = selectedThreadData
    ? suggestedReplies[selectedThreadData.id as keyof typeof suggestedReplies] || [
        "Thank you for your message! I'll get back to you shortly.",
        "I appreciate you reaching out. Let me look into this for you.",
        "Thanks for contacting us! How can I help you today?",
      ]
    : [];

  const handleToggleStar = (threadId: number) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, starred: !t.starred } : t))
    );
    const thread = threads.find((t) => t.id === threadId);
    enqueueSnackbar(
      `Message ${thread?.starred ? "unstarred" : "starred"}`,
      {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      }
    );
  };

  const handleToggleFlag = (threadId: number) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, flagged: !t.flagged } : t))
    );
    enqueueSnackbar("Message flagged for follow-up", {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleArchive = (threadId: number) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, archived: true, unread: false } : t))
    );
    enqueueSnackbar("Message archived", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleDelete = (threadId: number) => {
    setThreads((prev) => prev.filter((t) => t.id !== threadId));
    setSelectedThread(null);
    enqueueSnackbar("Message deleted", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleMarkAsRead = (threadId: number) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, unread: false } : t)));
  };

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    enqueueSnackbar("Reply sent successfully!", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setReplyText("");
    if (selectedThreadData) {
      handleMarkAsRead(selectedThreadData.id);
    }
  };

  const handleScheduleReply = () => {
    setShowScheduleModal(true);
  };

  const handleAssignThread = () => {
    setShowAssignModal(false);
    enqueueSnackbar("Message assigned to team member", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const unreadCount = threads.filter((t) => t.unread).length;
  const starredCount = threads.filter((t) => t.starred).length;
  const flaggedCount = threads.filter((t) => t.flagged).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Inbox</h1>
          <p className="text-sm text-gray-600 mt-1">
            {unreadCount} unread • {filteredThreads.length} total conversations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search messages..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" onClick={() => setShowFilterModal(true)}>
            <Filter className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <InboxIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-semibold text-gray-900">{threads.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Unread</p>
              <p className="text-xl font-semibold text-gray-900">{unreadCount}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Starred</p>
              <p className="text-xl font-semibold text-gray-900">{starredCount}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Flag className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Flagged</p>
              <p className="text-xl font-semibold text-gray-900">{flaggedCount}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Platform Filter Tabs */}
      <Card className="p-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          <Button
            variant={platformFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setPlatformFilter("all")}
          >
            All Platforms
          </Button>
          {(["instagram", "facebook", "twitter", "linkedin", "tiktok", "youtube"] as Platform[]).map(
            (platform) => (
              <Button
                key={platform}
                variant={platformFilter === platform ? "default" : "outline"}
                size="sm"
                onClick={() => setPlatformFilter(platform)}
                className="flex items-center gap-2"
              >
                <PlatformChip platform={platform} />
              </Button>
            )
          )}
        </div>
      </Card>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Thread List */}
        <Card className="lg:col-span-4 p-4 max-h-[800px] overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant={filterTab === "all" ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setFilterTab("all")}
            >
              <InboxIcon className="w-3 h-3 mr-1" />
              All
            </Button>
            <Button
              variant={filterTab === "unread" ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setFilterTab("unread")}
            >
              <Mail className="w-3 h-3 mr-1" />
              Unread
            </Button>
            <Button
              variant={filterTab === "starred" ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setFilterTab("starred")}
            >
              <Star className="w-3 h-3 mr-1" />
              Starred
            </Button>
          </div>

          <div className="space-y-2">
            {filteredThreads.length === 0 ? (
              <div className="text-center py-12">
                <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No messages found</p>
                <p className="text-sm text-gray-500 mt-1">
                  {filterTab !== "all"
                    ? `No ${filterTab} messages`
                    : searchQuery
                    ? "Try a different search"
                    : "Your inbox is empty"}
                </p>
              </div>
            ) : (
              filteredThreads.map((thread, idx) => {
                const actualIndex = threads.findIndex((t) => t.id === thread.id);
                return (
                  <div
                    key={thread.id}
                    onClick={() => {
                      setSelectedThread(actualIndex);
                      handleMarkAsRead(thread.id);
                    }}
                    className={`p-4 rounded-lg cursor-pointer transition-all border-2 hover:shadow-md ${
                      selectedThread === actualIndex
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : thread.unread
                        ? "border-blue-200 bg-white"
                        : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <img
                        src={thread.avatar}
                        alt={thread.sender}
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <h4
                              className={`text-sm truncate ${
                                thread.unread
                                  ? "font-semibold text-gray-900"
                                  : "font-medium text-gray-700"
                              }`}
                            >
                              {thread.sender}
                            </h4>
                            {thread.starred && (
                              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                            )}
                            {thread.flagged && (
                              <Flag className="w-3 h-3 text-red-500 fill-red-500 flex-shrink-0" />
                            )}
                          </div>
                          <span className="text-xs text-gray-500 flex-shrink-0">{thread.time}</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <PlatformChip platform={thread.platform} className="text-[10px]" />
                          {thread.unread && (
                            <span className="text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-medium">
                              NEW
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-gray-700 mb-1 line-clamp-1">
                      {thread.subject}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-2">{thread.preview}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {thread.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="text-[10px] text-gray-500">
                        {thread.messageCount} {thread.messageCount === 1 ? "message" : "messages"}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Conversation View */}
        <Card className="lg:col-span-5 p-6 flex flex-col max-h-[800px]">
          {selectedThreadData ? (
            <>
              {/* Thread Header */}
              <div className="pb-4 border-b border-gray-200 mb-4">
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={selectedThreadData.avatar}
                    alt={selectedThreadData.sender}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-lg font-semibold text-gray-900">
                        {selectedThreadData.sender}
                      </h2>
                      <PlatformChip platform={selectedThreadData.platform} />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{selectedThreadData.subject}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>{selectedThreadData.time}</span>
                      <span>•</span>
                      <span>Re: {selectedThreadData.postReference}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleStar(selectedThreadData.id)}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          selectedThreadData.starred
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-400"
                        }`}
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleFlag(selectedThreadData.id)}
                    >
                      <Flag
                        className={`w-4 h-4 ${
                          selectedThreadData.flagged
                            ? "text-red-500 fill-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleArchive(selectedThreadData.id)}
                    >
                      <Archive className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(selectedThreadData.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAssignModal(true)}
                    >
                      <Users className="w-3 h-3 mr-1" />
                      Assign
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowTagsModal(true)}>
                      <Tag className="w-3 h-3 mr-1" />
                      Tags
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowMessageDetail(true)}>
                      <Info className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {conversationMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isClient ? "justify-start" : "justify-end"}`}
                  >
                    <div className={`flex gap-2 max-w-[80%] ${msg.isClient ? "" : "flex-row-reverse"}`}>
                      {msg.isClient && msg.avatar && (
                        <img
                          src={msg.avatar}
                          alt={msg.from}
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                        />
                      )}
                      <div
                        className={`rounded-lg p-3 ${
                          msg.isClient
                            ? "bg-gray-100 text-gray-900"
                            : "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md"
                        }`}
                      >
                        <p className="text-xs font-medium mb-1 opacity-80">{msg.from}</p>
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-xs opacity-70">{msg.time}</p>
                          {msg.reactions && (
                            <div className="flex items-center gap-1">
                              {msg.reactions.like && (
                                <span className="text-xs flex items-center gap-1">
                                  <ThumbsUp className="w-3 h-3" /> {msg.reactions.like}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="pb-3 border-b border-gray-200 mb-3">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="w-4 h-4 mr-1" />
                    Like
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Heart className="w-4 h-4 mr-1" />
                    React
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Bookmark className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                </div>
              </div>

              {/* Reply Box */}
              <div>
                <Textarea
                  placeholder="Type your reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="mb-3"
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ImageIcon className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Smile className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={handleScheduleReply}>
                      <Clock className="w-4 h-4 mr-2" />
                      Schedule
                    </Button>
                    <Button onClick={handleSendReply}>
                      <Send className="w-4 h-4 mr-2" />
                      Send Reply
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Select a conversation</p>
                <p className="text-sm text-gray-500 mt-1">
                  Choose a message from the list to view and reply
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Suggested Replies & Info Panel */}
        <Card className="lg:col-span-3 p-6 max-h-[800px] overflow-y-auto">
          {selectedThreadData ? (
            <>
              {/* Contact Info */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{selectedThreadData.sender}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MessageCircle className="w-4 h-4 text-gray-400" />
                    <PlatformChip platform={selectedThreadData.platform} />
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">First contact: 2 weeks ago</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View Profile
                </Button>
              </div>

              {/* Sentiment Analysis */}
              <div className="mb-6 p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                <h3 className="text-xs font-semibold text-gray-900 mb-2">Sentiment Analysis</h3>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      selectedThreadData.sentiment === "positive"
                        ? "bg-green-500"
                        : selectedThreadData.sentiment === "negative"
                        ? "bg-red-500"
                        : "bg-gray-500"
                    }`}
                  />
                  <span className="text-sm font-medium capitalize text-gray-900">
                    {selectedThreadData.sentiment}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedThreadData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  <Button variant="ghost" size="sm" onClick={() => setShowTagsModal(true)}>
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Suggested Replies */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Suggested Replies</h3>
                <p className="text-xs text-gray-600 mb-3">
                  AI-generated responses based on conversation context
                </p>
                <div className="space-y-2">
                  {currentSuggestedReplies.map((reply, idx) => (
                    <div
                      key={idx}
                      onClick={() => setReplyText(reply)}
                      className="p-3 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition-all hover:shadow-md"
                    >
                      <p className="text-sm text-gray-900">{reply}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Generate More
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <Info className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-600">
                Select a message to view details and suggestions
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Message Detail Modal */}
      <Dialog open={showMessageDetail} onOpenChange={setShowMessageDetail}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Message Details</DialogTitle>
            <DialogDescription>Full information about this conversation</DialogDescription>
          </DialogHeader>

          {selectedThreadData && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">Sender</Label>
                  <p className="text-sm text-gray-900 mt-1">{selectedThreadData.sender}</p>
                </div>
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">Platform</Label>
                  <div className="mt-1">
                    <PlatformChip platform={selectedThreadData.platform} />
                  </div>
                </div>
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Received
                  </Label>
                  <p className="text-sm text-gray-900 mt-1">{selectedThreadData.time}</p>
                </div>
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Message Count
                  </Label>
                  <p className="text-sm text-gray-900 mt-1">
                    {selectedThreadData.messageCount} messages
                  </p>
                </div>
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Reference Post
                  </Label>
                  <p className="text-sm text-blue-600 mt-1 cursor-pointer hover:underline">
                    {selectedThreadData.postReference}
                  </p>
                </div>
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Sentiment
                  </Label>
                  <p className="text-sm text-gray-900 mt-1 capitalize">
                    {selectedThreadData.sentiment}
                  </p>
                </div>
              </div>

              <div>
                <Label className="text-xs font-semibold text-gray-600 uppercase">Tags</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedThreadData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-xs font-semibold text-gray-600 uppercase">Status</Label>
                <div className="flex items-center gap-2 mt-2">
                  {selectedThreadData.unread && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      Unread
                    </span>
                  )}
                  {selectedThreadData.starred && (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                      Starred
                    </span>
                  )}
                  {selectedThreadData.flagged && (
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                      Flagged
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMessageDetail(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Modal */}
      <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Conversation</DialogTitle>
            <DialogDescription>Assign this message to a team member</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="team-member">Team Member</Label>
              <select
                id="team-member"
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm mt-1"
              >
                <option>Sarah Johnson</option>
                <option>Mike Chen</option>
                <option>Emily Rodriguez</option>
              </select>
            </div>

            <div>
              <Label htmlFor="assign-note">Note (optional)</Label>
              <Textarea
                id="assign-note"
                placeholder="Add a note for the assignee..."
                rows={3}
                className="mt-1"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="notify-assignee" defaultChecked />
              <label htmlFor="notify-assignee" className="text-sm text-gray-700">
                Send notification to assignee
              </label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleAssignThread}>Assign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Tags Modal */}
      <Dialog open={showTagsModal} onOpenChange={setShowTagsModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage Tags</DialogTitle>
            <DialogDescription>Add or remove tags for this conversation</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Current Tags</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedThreadData?.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-2"
                  >
                    {tag}
                    <X className="w-3 h-3 cursor-pointer hover:text-blue-900" />
                  </span>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="new-tag">Add New Tag</Label>
              <Input id="new-tag" placeholder="Enter tag name..." className="mt-1" />
            </div>

            <div>
              <Label>Suggested Tags</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {["support", "feedback", "question", "bug", "feature-request"].map((tag) => (
                  <span
                    key={tag}
                    className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200"
                  >
                    + {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTagsModal(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowTagsModal(false)}>Save Tags</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Reply Modal */}
      <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Reply</DialogTitle>
            <DialogDescription>Set a time to send your reply</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="schedule-date">Date</Label>
              <Input id="schedule-date" type="date" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="schedule-time">Time</Label>
              <Input id="schedule-time" type="time" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="schedule-message">Message</Label>
              <Textarea
                id="schedule-message"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                rows={4}
                className="mt-1"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScheduleModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowScheduleModal(false);
                enqueueSnackbar("Reply scheduled successfully!", {
                  variant: "success",
                  anchorOrigin: { vertical: "top", horizontal: "right" },
                });
              }}
            >
              <Clock className="w-4 h-4 mr-2" />
              Schedule Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Filter Modal */}
      <Dialog open={showFilterModal} onOpenChange={setShowFilterModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter Messages</DialogTitle>
            <DialogDescription>Customize your inbox view</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Message Status</Label>
              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="filter-unread" />
                  <label htmlFor="filter-unread" className="text-sm text-gray-700">
                    Unread only
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="filter-starred" />
                  <label htmlFor="filter-starred" className="text-sm text-gray-700">
                    Starred only
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="filter-flagged" />
                  <label htmlFor="filter-flagged" className="text-sm text-gray-700">
                    Flagged only
                  </label>
                </div>
              </div>
            </div>

            <div>
              <Label>Sentiment</Label>
              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="sentiment-positive" defaultChecked />
                  <label htmlFor="sentiment-positive" className="text-sm text-gray-700">
                    Positive
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="sentiment-neutral" defaultChecked />
                  <label htmlFor="sentiment-neutral" className="text-sm text-gray-700">
                    Neutral
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="sentiment-negative" defaultChecked />
                  <label htmlFor="sentiment-negative" className="text-sm text-gray-700">
                    Negative
                  </label>
                </div>
              </div>
            </div>

            <div>
              <Label>Date Range</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Input type="date" placeholder="From" />
                <Input type="date" placeholder="To" />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowFilterModal(false)}>
              Clear Filters
            </Button>
            <Button onClick={() => setShowFilterModal(false)}>Apply Filters</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}