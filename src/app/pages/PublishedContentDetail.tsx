import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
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
  Youtube,
  Mail,
  Eye,
  Heart,
  Share2,
  MessageCircle,
  Calendar,
  Clock,
  Edit2,
  Trash2,
  Pause,
  Play,
  Copy,
  ExternalLink,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { useSnackbar } from "notistack";

export function PublishedContentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);

  // Mock data - in real app, fetch based on ID
  const post = {
    id: "POST-001",
    title: "Premium Wireless Headphones Launch",
    content:
      "🎧 Introducing our new Premium Wireless Headphones! Experience crystal-clear sound with 30-hour battery life, active noise cancellation, and premium comfort. Available now at 20% off for early adopters! #TechInnovation #Audio #Headphones",
    campaign: "Product Marketing Q1",
    publishedAt: "2026-03-04 10:00 AM",
    status: "published" as const,
    images: [
      "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1760386129113-6e20e3b59731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjYzNDgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    platforms: [
      {
        platform: "instagram",
        name: "Instagram",
        icon: Instagram,
        color: "bg-pink-500",
        postId: "IG-12345",
        status: "published" as const,
        publishedAt: "2026-03-04 10:00 AM",
        url: "https://instagram.com/p/example123",
        image: "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        metrics: {
          views: 12500,
          likes: 890,
          shares: 45,
          comments: 67,
          engagement: 8.02,
          trend: "up",
        },
        content:
          "🎧 Introducing our new Premium Wireless Headphones! Experience crystal-clear sound with 30-hour battery life...\n\n#TechInnovation #Audio #Headphones #NewProduct",
      },
      {
        platform: "facebook",
        name: "Facebook",
        icon: Facebook,
        color: "bg-blue-600",
        postId: "FB-67890",
        status: "published" as const,
        publishedAt: "2026-03-04 10:05 AM",
        url: "https://facebook.com/posts/example456",
        image: "https://images.unsplash.com/photo-1760386129113-6e20e3b59731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjYzNDgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
        metrics: {
          views: 8200,
          likes: 520,
          shares: 38,
          comments: 42,
          engagement: 7.32,
          trend: "up",
        },
        content:
          "Introducing our new Premium Wireless Headphones! 🎧\n\nKey Features:\n✓ 30-hour battery life\n✓ Active noise cancellation\n✓ Premium sound quality\n✓ Comfortable design\n\n20% OFF for early adopters! Link in bio.",
      },
      {
        platform: "linkedin",
        name: "LinkedIn",
        icon: Linkedin,
        color: "bg-blue-700",
        postId: "LI-54321",
        status: "published" as const,
        publishedAt: "2026-03-04 10:10 AM",
        url: "https://linkedin.com/posts/example789",
        image: "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        metrics: {
          views: 5600,
          likes: 310,
          shares: 28,
          comments: 19,
          engagement: 6.38,
          trend: "stable",
        },
        content:
          "We're excited to announce the launch of our Premium Wireless Headphones.\n\nEngineered for professionals who demand excellence, our headphones deliver:\n• Superior audio quality\n• 30-hour battery life\n• Active noise cancellation\n• Ergonomic design\n\nSpecial launch pricing available for a limited time.",
      },
    ],
  };

  const handleDelete = () => {
    setShowDeleteModal(false);
    enqueueSnackbar("Post deleted successfully", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handlePause = () => {
    setShowPauseModal(false);
    enqueueSnackbar("Post paused successfully", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    enqueueSnackbar("Link copied to clipboard", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const activePlatforms = activeTab === "all" ? post.platforms : post.platforms.filter((p) => p.platform === activeTab);

  const totalMetrics = post.platforms.reduce(
    (acc, p) => ({
      views: acc.views + p.metrics.views,
      likes: acc.likes + p.metrics.likes,
      shares: acc.shares + p.metrics.shares,
      comments: acc.comments + p.metrics.comments,
    }),
    { views: 0, likes: 0, shares: 0, comments: 0 }
  );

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
        <span className="text-gray-900 font-medium">{post.title}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Published {post.publishedAt}
            </span>
            <span>•</span>
            <span>{post.campaign}</span>
            <StatusBadge status={post.status}>{post.status}</StatusBadge>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowPauseModal(true)}>
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowDeleteModal(true)}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Campaign Images */}
      {post.images && post.images.length > 0 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {post.images.map((image, idx) => (
            <img
              key={idx}
              src={image}
              alt={`${post.title} - Image ${idx + 1}`}
              className="w-48 h-48 object-cover rounded-xl flex-shrink-0 border-2 border-gray-200"
            />
          ))}
        </div>
      )}

      {/* Overall Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Views</span>
            <Eye className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalMetrics.views.toLocaleString()}</p>
          <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" />
            +12.5% vs last post
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Likes</span>
            <Heart className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalMetrics.likes.toLocaleString()}</p>
          <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" />
            +8.3% vs last post
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Shares</span>
            <Share2 className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalMetrics.shares.toLocaleString()}</p>
          <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
            <TrendingDown className="w-3 h-3" />
            -2.1% vs last post
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Comments</span>
            <MessageCircle className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalMetrics.comments.toLocaleString()}</p>
          <Link to={`/published-contents/${id}/replies`}>
            <Button variant="link" size="sm" className="p-0 h-auto text-xs">
              View all replies →
            </Button>
          </Link>
        </Card>
      </div>

      {/* Platform Tabs */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Button
            variant={activeTab === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("all")}
          >
            All Platforms
          </Button>
          {post.platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <Button
                key={platform.platform}
                variant={activeTab === platform.platform ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab(platform.platform)}
                className="flex items-center gap-2"
              >
                <Icon className="w-4 h-4" />
                {platform.name}
              </Button>
            );
          })}
        </div>

        {/* Platform Details */}
        <div className="space-y-6">
          {activePlatforms.map((platform) => {
            const Icon = platform.icon;
            const TrendIcon = platform.metrics.trend === "up" ? TrendingUp : platform.metrics.trend === "down" ? TrendingDown : BarChart3;
            
            return (
              <div
                key={platform.postId}
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-all cursor-pointer group"
                onClick={() => navigate(`/published-contents/${id}/platform/${platform.platform}`)}
              >
                {/* Platform Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${platform.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{platform.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <Clock className="w-3 h-3" />
                        {platform.publishedAt}
                        <span>•</span>
                        <StatusBadge status={platform.status}>{platform.status}</StatusBadge>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleCopyLink(platform.url); }}>
                      <Copy className="w-4 h-4" />
                    </Button>
                    <a href={platform.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </a>
                    <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Platform Image */}
                {platform.image && (
                  <div className="mb-4">
                    <img
                      src={platform.image}
                      alt={`${platform.name} post`}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Platform Content */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-700 whitespace-pre-wrap line-clamp-3">{platform.content}</p>
                </div>

                {/* Platform Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                    <Eye className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {platform.metrics.views.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Views</p>
                  </div>
                  <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                    <Heart className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {platform.metrics.likes.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Likes</p>
                  </div>
                  <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                    <Share2 className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {platform.metrics.shares.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Shares</p>
                  </div>
                  <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                    <MessageCircle className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {platform.metrics.comments.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Comments</p>
                  </div>
                  <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                    <TrendIcon className={`w-5 h-5 mx-auto mb-1 ${
                      platform.metrics.trend === "up" ? "text-green-600" :
                      platform.metrics.trend === "down" ? "text-red-600" : "text-gray-600"
                    }`} />
                    <p className="text-lg font-semibold text-gray-900">
                      {platform.metrics.engagement}%
                    </p>
                    <p className="text-xs text-gray-500">Engagement</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <DialogTitle>Delete Published Post?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the post from all platforms
              and remove all associated metrics data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pause Confirmation Modal */}
      <Dialog open={showPauseModal} onOpenChange={setShowPauseModal}>
        <DialogContent>
          <DialogHeader>
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mb-4">
              <Pause className="w-6 h-6 text-yellow-600" />
            </div>
            <DialogTitle>Pause This Post?</DialogTitle>
            <DialogDescription>
              The post will be hidden from all platforms but can be resumed later. Existing engagement
              data will be preserved.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPauseModal(false)}>
              Cancel
            </Button>
            <Button onClick={handlePause}>
              Pause Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
