import { useState } from "react";
import { Link, useParams } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  ChevronRight,
  Home,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  MessageCircle,
  Send,
  Heart,
  Reply as ReplyIcon,
  Trash2,
  Flag,
  MoreVertical,
  Search,
  Filter,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useSnackbar } from "notistack";

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  platform: string;
  platformIcon: any;
  timestamp: string;
  likes: number;
  hasReplied: boolean;
  replies: {
    id: string;
    content: string;
    timestamp: string;
    isOwn: boolean;
  }[];
  flagged: boolean;
}

export function PublishedContentReplies() {
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPlatform, setFilterPlatform] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Mock data
  const postTitle = "Premium Wireless Headphones Launch";

  const comments: Comment[] = [
    {
      id: "C-001",
      author: "Sarah Johnson",
      avatar: "SJ",
      content: "These look amazing! Do they support both iOS and Android?",
      platform: "instagram",
      platformIcon: Instagram,
      timestamp: "2 hours ago",
      likes: 12,
      hasReplied: true,
      replies: [
        {
          id: "R-001",
          content: "Yes! Our headphones are compatible with both iOS and Android devices via Bluetooth 5.0. Thanks for asking!",
          timestamp: "1 hour ago",
          isOwn: true,
        },
      ],
      flagged: false,
    },
    {
      id: "C-002",
      author: "Michael Chen",
      avatar: "MC",
      content: "How does the noise cancellation compare to industry leaders like Sony or Bose?",
      platform: "facebook",
      platformIcon: Facebook,
      timestamp: "3 hours ago",
      likes: 8,
      hasReplied: false,
      replies: [],
      flagged: false,
    },
    {
      id: "C-003",
      author: "Emily Rodriguez",
      avatar: "ER",
      content: "Love the design! 😍 Are they available in different colors?",
      platform: "instagram",
      platformIcon: Instagram,
      timestamp: "4 hours ago",
      likes: 24,
      hasReplied: true,
      replies: [
        {
          id: "R-002",
          content: "Thank you! Currently available in Midnight Black, Pearl White, and Navy Blue. More colors coming soon!",
          timestamp: "3 hours ago",
          isOwn: true,
        },
      ],
      flagged: false,
    },
    {
      id: "C-004",
      author: "David Park",
      avatar: "DP",
      content: "This is just marketing hype. Overpriced garbage.",
      platform: "twitter",
      platformIcon: Twitter,
      timestamp: "5 hours ago",
      likes: 2,
      hasReplied: false,
      replies: [],
      flagged: true,
    },
    {
      id: "C-005",
      author: "Amanda Williams",
      avatar: "AW",
      content: "Can you provide more details about the battery technology? I'm interested in the technical specs.",
      platform: "linkedin",
      platformIcon: Linkedin,
      timestamp: "6 hours ago",
      likes: 15,
      hasReplied: true,
      replies: [
        {
          id: "R-003",
          content: "Our headphones use advanced lithium-ion battery technology with fast charging support. 10 minutes of charging provides 5 hours of playback. Full specs available on our website!",
          timestamp: "5 hours ago",
          isOwn: true,
        },
      ],
      flagged: false,
    },
    {
      id: "C-006",
      author: "James Taylor",
      avatar: "JT",
      content: "What's the warranty period on these?",
      platform: "facebook",
      platformIcon: Facebook,
      timestamp: "7 hours ago",
      likes: 5,
      hasReplied: false,
      replies: [],
      flagged: false,
    },
    {
      id: "C-007",
      author: "Lisa Martinez",
      avatar: "LM",
      content: "Just ordered mine! Can't wait to try them out 🎧",
      platform: "instagram",
      platformIcon: Instagram,
      timestamp: "8 hours ago",
      likes: 31,
      hasReplied: true,
      replies: [
        {
          id: "R-004",
          content: "That's wonderful! We hope you love them. Feel free to reach out if you have any questions!",
          timestamp: "7 hours ago",
          isOwn: true,
        },
      ],
      flagged: false,
    },
  ];

  const filteredComments = comments.filter((comment) => {
    const matchesSearch =
      comment.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPlatform =
      filterPlatform === "all" || comment.platform === filterPlatform;

    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "replied" && comment.hasReplied) ||
      (filterStatus === "pending" && !comment.hasReplied) ||
      (filterStatus === "flagged" && comment.flagged);

    return matchesSearch && matchesPlatform && matchesStatus;
  });

  const handleReply = (commentId: string) => {
    if (!replyText.trim()) {
      enqueueSnackbar("Please enter a reply", {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }

    enqueueSnackbar("Reply sent successfully", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });

    setReplyText("");
    setReplyingTo(null);
  };

  const handleDelete = () => {
    enqueueSnackbar("Comment deleted successfully", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setShowDeleteModal(false);
    setDeletingId(null);
  };

  const handleFlag = (commentId: string) => {
    enqueueSnackbar("Comment flagged for review", {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const getPlatformColor = (platform: string) => {
    const colors: { [key: string]: string } = {
      instagram: "bg-pink-500",
      facebook: "bg-blue-600",
      twitter: "bg-blue-400",
      linkedin: "bg-blue-700",
    };
    return colors[platform] || "bg-gray-500";
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-600">
        <Link to="/" className="hover:text-gray-900 transition-colors">
          <Home className="w-4 h-4" />
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/published-contents" className="hover:text-gray-900 transition-colors">
          Published Contents
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link to={`/published-contents/${id}`} className="hover:text-gray-900 transition-colors">
          {postTitle}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">Replies</span>
      </nav>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Manage Replies</h1>
        <p className="text-sm text-gray-600 mt-1">{postTitle}</p>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search comments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Platform Filter */}
          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
            <option value="twitter">Twitter</option>
            <option value="linkedin">LinkedIn</option>
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending Reply</option>
            <option value="replied">Replied</option>
            <option value="flagged">Flagged</option>
          </select>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Total Comments</p>
          <p className="text-2xl font-bold text-gray-900">{comments.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Pending Reply</p>
          <p className="text-2xl font-bold text-orange-600">
            {comments.filter((c) => !c.hasReplied).length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Replied</p>
          <p className="text-2xl font-bold text-green-600">
            {comments.filter((c) => c.hasReplied).length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600 mb-1">Flagged</p>
          <p className="text-2xl font-bold text-red-600">
            {comments.filter((c) => c.flagged).length}
          </p>
        </Card>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {filteredComments.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No comments found</h3>
              <p className="text-sm text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          </Card>
        ) : (
          filteredComments.map((comment) => {
            const PlatformIcon = comment.platformIcon;
            const platformColor = getPlatformColor(comment.platform);
            const isReplying = replyingTo === comment.id;

            return (
              <Card key={comment.id} className={`p-6 ${comment.flagged ? "border-red-300 bg-red-50" : ""}`}>
                {/* Comment Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-gray-700">{comment.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{comment.author}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className={`w-5 h-5 ${platformColor} rounded flex items-center justify-center`}>
                            <PlatformIcon className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-xs text-gray-500">{comment.timestamp}</span>
                          {comment.flagged && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                              Flagged
                            </span>
                          )}
                          {comment.hasReplied && (
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Replied
                            </span>
                          )}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{comment.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <button className="flex items-center gap-1 hover:text-gray-700">
                        <Heart className="w-4 h-4" />
                        {comment.likes}
                      </button>
                      <button
                        className="flex items-center gap-1 hover:text-blue-600"
                        onClick={() => setReplyingTo(isReplying ? null : comment.id)}
                      >
                        <ReplyIcon className="w-4 h-4" />
                        Reply
                      </button>
                      <button
                        className="flex items-center gap-1 hover:text-red-600"
                        onClick={() => handleFlag(comment.id)}
                      >
                        <Flag className="w-4 h-4" />
                        Flag
                      </button>
                      <button
                        className="flex items-center gap-1 hover:text-red-600"
                        onClick={() => {
                          setDeletingId(comment.id);
                          setShowDeleteModal(true);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>

                {/* Existing Replies */}
                {comment.replies.length > 0 && (
                  <div className="ml-14 space-y-3 mb-4">
                    {comment.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className={`p-4 rounded-lg ${
                          reply.isOwn ? "bg-blue-50 border border-blue-200" : "bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            {reply.isOwn ? "You" : "User"}
                          </span>
                          <span className="text-xs text-gray-500">{reply.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-700">{reply.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Form */}
                {isReplying && (
                  <div className="ml-14 mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <Textarea
                      placeholder="Type your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows={3}
                      className="mb-3"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleReply(comment.id)}>
                        <Send className="w-4 h-4 mr-2" />
                        Send Reply
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <DialogTitle>Delete Comment?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The comment will be permanently deleted from the platform.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Comment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
