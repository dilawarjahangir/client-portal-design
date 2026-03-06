import { useState } from "react";
import { Link, useParams } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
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
  Eye,
  Heart,
  Share2,
  MessageCircle,
  Calendar,
  Clock,
  User,
  Send,
  Trash2,
  AlertCircle,
  ThumbsUp,
  Reply,
  MoreVertical,
} from "lucide-react";
import { useSnackbar } from "notistack";

export function PlatformDetail() {
  const { id, platform } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Mock data
  const platformIcons: { [key: string]: any } = {
    instagram: Instagram,
    facebook: Facebook,
    twitter: Twitter,
    linkedin: Linkedin,
  };

  const platformColors: { [key: string]: string } = {
    instagram: "bg-pink-500",
    facebook: "bg-blue-600",
    twitter: "bg-blue-400",
    linkedin: "bg-blue-700",
  };

  const platformData = {
    instagram: {
      name: "Instagram",
      postId: "IG-12345",
      title: "Premium Wireless Headphones Launch",
      content:
        "🎧 Introducing our new Premium Wireless Headphones! Experience crystal-clear sound with 30-hour battery life, active noise cancellation, and premium comfort.\n\nAvailable now at 20% off for early adopters! Link in bio 🔗\n\n#TechInnovation #Audio #Headphones #NewProduct #WirelessAudio",
      image:
        "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      publishedAt: "2026-03-04 10:00 AM",
      status: "published" as const,
      url: "https://instagram.com/p/example123",
      metrics: {
        views: 12500,
        likes: 890,
        shares: 45,
        comments: 67,
        saves: 124,
        engagement: 8.02,
      },
      comments: [
        {
          id: "C-001",
          author: "Sarah Johnson",
          username: "@sarahjohnson",
          avatar: "SJ",
          content: "These look amazing! Do they support both iOS and Android? 🤔",
          timestamp: "2 hours ago",
          likes: 12,
          replies: [
            {
              id: "R-001",
              author: "Your Company",
              username: "@yourcompany",
              content: "Yes! Our headphones are compatible with both iOS and Android devices via Bluetooth 5.0. Thanks for asking! 😊",
              timestamp: "1 hour ago",
              isOwn: true,
            },
          ],
        },
        {
          id: "C-002",
          author: "Emily Rodriguez",
          username: "@emilyrodriguez",
          avatar: "ER",
          content: "Love the design! 😍 Are they available in different colors?",
          timestamp: "4 hours ago",
          likes: 24,
          replies: [
            {
              id: "R-002",
              author: "Your Company",
              username: "@yourcompany",
              content: "Thank you! Currently available in Midnight Black, Pearl White, and Navy Blue. More colors coming soon! 🎨",
              timestamp: "3 hours ago",
              isOwn: true,
            },
          ],
        },
        {
          id: "C-003",
          author: "Michael Chen",
          username: "@michaelchen",
          avatar: "MC",
          content: "How does the noise cancellation compare to industry leaders like Sony or Bose?",
          timestamp: "5 hours ago",
          likes: 8,
          replies: [],
        },
        {
          id: "C-004",
          author: "Lisa Martinez",
          username: "@lisamartinez",
          avatar: "LM",
          content: "Just ordered mine! Can't wait to try them out 🎧✨",
          timestamp: "8 hours ago",
          likes: 31,
          replies: [
            {
              id: "R-003",
              author: "Your Company",
              username: "@yourcompany",
              content: "That's wonderful! We hope you love them. Feel free to reach out if you have any questions! 💙",
              timestamp: "7 hours ago",
              isOwn: true,
            },
          ],
        },
      ],
    },
    facebook: {
      name: "Facebook",
      postId: "FB-67890",
      title: "Premium Wireless Headphones Launch",
      content:
        "Introducing our new Premium Wireless Headphones! 🎧\n\nKey Features:\n✓ 30-hour battery life\n✓ Active noise cancellation\n✓ Premium sound quality\n✓ Comfortable design\n✓ Fast charging support\n\n20% OFF for early adopters! Click the link below to order now.\n\nPerfect for work, travel, and everyday listening. Experience audio like never before!",
      image:
        "https://images.unsplash.com/photo-1760386129113-6e20e3b59731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjYzNDgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      publishedAt: "2026-03-04 10:05 AM",
      status: "published" as const,
      url: "https://facebook.com/posts/example456",
      metrics: {
        views: 8200,
        likes: 520,
        shares: 38,
        comments: 42,
        saves: 0,
        engagement: 7.32,
      },
      comments: [
        {
          id: "C-FB-001",
          author: "David Park",
          username: "David Park",
          avatar: "DP",
          content: "Great product! How long does shipping usually take?",
          timestamp: "3 hours ago",
          likes: 5,
          replies: [],
        },
        {
          id: "C-FB-002",
          author: "Amanda Williams",
          username: "Amanda Williams",
          avatar: "AW",
          content: "Can you provide more details about the battery technology?",
          timestamp: "6 hours ago",
          likes: 15,
          replies: [
            {
              id: "R-FB-001",
              author: "Your Company",
              username: "Your Company",
              content: "Our headphones use advanced lithium-ion battery technology with fast charging support. 10 minutes of charging provides 5 hours of playback!",
              timestamp: "5 hours ago",
              isOwn: true,
            },
          ],
        },
      ],
    },
    linkedin: {
      name: "LinkedIn",
      postId: "LI-54321",
      title: "Premium Wireless Headphones Launch",
      content:
        "We're excited to announce the launch of our Premium Wireless Headphones.\n\nEngineered for professionals who demand excellence, our headphones deliver:\n• Superior audio quality for calls and music\n• 30-hour battery life for all-day productivity\n• Active noise cancellation to eliminate distractions\n• Ergonomic design for maximum comfort\n• Bluetooth 5.0 for seamless connectivity\n\nSpecial launch pricing available for a limited time. Visit our website to learn more and take advantage of our early adopter discount.\n\n#Innovation #AudioTechnology #ProductLaunch #ProfessionalAudio",
      image:
        "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      publishedAt: "2026-03-04 10:10 AM",
      status: "published" as const,
      url: "https://linkedin.com/posts/example789",
      metrics: {
        views: 5600,
        likes: 310,
        shares: 28,
        comments: 19,
        saves: 0,
        engagement: 6.38,
      },
      comments: [
        {
          id: "C-LI-001",
          author: "Robert Thompson",
          username: "Robert Thompson",
          avatar: "RT",
          content: "Impressive specs! How does this compare to your previous model?",
          timestamp: "2 hours ago",
          likes: 18,
          replies: [],
        },
        {
          id: "C-LI-002",
          author: "Jennifer Lee",
          username: "Jennifer Lee",
          avatar: "JL",
          content: "Perfect timing! I've been looking for new headphones for remote work.",
          timestamp: "5 hours ago",
          likes: 12,
          replies: [
            {
              id: "R-LI-001",
              author: "Your Company",
              username: "Your Company",
              content: "Great to hear! These are specifically designed for professionals working in hybrid environments. The noise cancellation is perfect for focus work!",
              timestamp: "4 hours ago",
              isOwn: true,
            },
          ],
        },
      ],
    },
  };

  const currentPlatform = platformData[platform as keyof typeof platformData];
  const Icon = platformIcons[platform || "instagram"];
  const color = platformColors[platform || "instagram"];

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
    enqueueSnackbar("Comment hidden successfully", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setShowDeleteModal(false);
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
          {currentPlatform.title}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{currentPlatform.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-center gap-4">
        <div className={`w-16 h-16 ${color} rounded-xl flex items-center justify-center`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{currentPlatform.name} Post Details</h1>
          <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {currentPlatform.publishedAt}
            </span>
            <StatusBadge status={currentPlatform.status}>{currentPlatform.status}</StatusBadge>
          </div>
        </div>
      </div>

      {/* Post Content */}
      <Card className="p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Post Content</h3>
        
        {/* Image */}
        <div className="mb-4">
          <img
            src={currentPlatform.image}
            alt={currentPlatform.title}
            className="w-full max-h-96 object-cover rounded-lg"
          />
        </div>

        {/* Text Content */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{currentPlatform.content}</p>
        </div>

        {/* Post URL */}
        <div className="flex items-center gap-2 text-sm text-blue-600">
          <a href={currentPlatform.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
            View original post on {currentPlatform.name} →
          </a>
        </div>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="p-4 text-center">
          <Eye className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">
            {currentPlatform.metrics.views.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Views</p>
        </Card>
        <Card className="p-4 text-center">
          <Heart className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">
            {currentPlatform.metrics.likes.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Likes</p>
        </Card>
        <Card className="p-4 text-center">
          <Share2 className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">
            {currentPlatform.metrics.shares.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Shares</p>
        </Card>
        <Card className="p-4 text-center">
          <MessageCircle className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">
            {currentPlatform.metrics.comments.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Comments</p>
        </Card>
        <Card className="p-4 text-center">
          <ThumbsUp className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{currentPlatform.metrics.engagement}%</p>
          <p className="text-xs text-gray-500 mt-1">Engagement</p>
        </Card>
      </div>

      {/* Comments Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-gray-900">
            Comments & Replies ({currentPlatform.comments.length})
          </h3>
          <Button variant="outline" size="sm">
            Sort by: Most Recent
          </Button>
        </div>

        <div className="space-y-6">
          {currentPlatform.comments.map((comment) => (
            <div key={comment.id} className="border-b border-gray-200 pb-6 last:border-0">
              {/* Comment */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-gray-700">{comment.avatar}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">{comment.author}</p>
                      <p className="text-xs text-gray-500">{comment.username} • {comment.timestamp}</p>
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
                      onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                    >
                      <Reply className="w-4 h-4" />
                      Reply
                    </button>
                    <button
                      className="flex items-center gap-1 hover:text-red-600"
                      onClick={() => setShowDeleteModal(true)}
                    >
                      <Trash2 className="w-4 h-4" />
                      Hide
                    </button>
                  </div>

                  {/* Existing Replies */}
                  {comment.replies.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {comment.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className={`flex gap-3 pl-4 border-l-2 ${
                            reply.isOwn ? "border-blue-500 bg-blue-50" : "border-gray-200"
                          } p-3 rounded-r-lg`}
                        >
                          <User className="w-6 h-6 text-gray-400 flex-shrink-0" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-gray-900">{reply.author}</span>
                              {reply.isOwn && (
                                <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
                                  You
                                </span>
                              )}
                              <span className="text-xs text-gray-500">{reply.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-700">{reply.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Form */}
                  {replyingTo === comment.id && (
                    <div className="mt-4 pl-4 border-l-2 border-blue-500">
                      <Textarea
                        placeholder="Write your reply..."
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
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Delete Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <DialogTitle>Hide This Comment?</DialogTitle>
            <DialogDescription>
              This will hide the comment from your post. You can always unhide it later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Hide Comment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
