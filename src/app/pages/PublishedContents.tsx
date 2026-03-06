import { useState } from "react";
import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import {
  Search,
  Filter,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Calendar,
  MessageCircle,
  Heart,
  Share2,
  MoreVertical,
  Eye,
  TrendingUp,
} from "lucide-react";

interface PublishedPost {
  id: string;
  title: string;
  content: string;
  images: string[];
  platforms: {
    platform: string;
    postId: string;
    status: "published" | "failed" | "pending";
    publishedAt: string;
    metrics: {
      views: number;
      likes: number;
      shares: number;
      comments: number;
    };
  }[];
  campaign: string;
  publishedAt: string;
  totalEngagement: number;
}

export function PublishedContents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");

  const posts: PublishedPost[] = [
    {
      id: "POST-001",
      title: "Premium Wireless Headphones Launch",
      content:
        "🎧 Introducing our new Premium Wireless Headphones! Experience crystal-clear sound with 30-hour battery life...",
      images: [
        "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1760386129113-6e20e3b59731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjYzNDgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      platforms: [
        {
          platform: "instagram",
          postId: "IG-12345",
          status: "published",
          publishedAt: "2026-03-04 10:00 AM",
          metrics: { views: 12500, likes: 890, shares: 45, comments: 67 },
        },
        {
          platform: "facebook",
          postId: "FB-67890",
          status: "published",
          publishedAt: "2026-03-04 10:05 AM",
          metrics: { views: 8200, likes: 520, shares: 38, comments: 42 },
        },
        {
          platform: "linkedin",
          postId: "LI-54321",
          status: "published",
          publishedAt: "2026-03-04 10:10 AM",
          metrics: { views: 5600, likes: 310, shares: 28, comments: 19 },
        },
      ],
      campaign: "Product Marketing Q1",
      publishedAt: "2026-03-04",
      totalEngagement: 1959,
    },
    {
      id: "POST-002",
      title: "Annual Tech Conference 2026",
      content:
        "📅 Save the date! Our annual tech conference is happening on May 15th. Join 20+ industry experts discussing AI, cloud computing...",
      images: [
        "https://images.unsplash.com/photo-1760386129113-6e20e3b59731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc3MjYzNDgzMXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1675119711588-ecd395253cec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMG1hcmtldGluZyUyMGNhbXBhaWduJTIwc29jaWFsJTIwbWVkaWF8ZW58MXx8fHwxNzcyNjM0ODMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      platforms: [
        {
          platform: "instagram",
          postId: "IG-12346",
          status: "published",
          publishedAt: "2026-03-03 2:00 PM",
          metrics: { views: 9800, likes: 650, shares: 32, comments: 45 },
        },
        {
          platform: "facebook",
          postId: "FB-67891",
          status: "published",
          publishedAt: "2026-03-03 2:05 PM",
          metrics: { views: 11200, likes: 780, shares: 52, comments: 68 },
        },
        {
          platform: "twitter",
          postId: "TW-98765",
          status: "failed",
          publishedAt: "2026-03-03 2:10 PM",
          metrics: { views: 0, likes: 0, shares: 0, comments: 0 },
        },
      ],
      campaign: "Upcoming Event Promo",
      publishedAt: "2026-03-03",
      totalEngagement: 1627,
    },
    {
      id: "POST-003",
      title: "Brand Awareness - Spring Collection",
      content:
        "🌸 Spring into style with our new collection! Fresh designs, sustainable materials, and vibrant colors that celebrate the season...",
      images: [
        "https://images.unsplash.com/photo-1768289222419-255b80c65259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBmYXNoaW9uJTIwY29sbGVjdGlvbiUyMGFwcGFyZWx8ZW58MXx8fHwxNzcyNjM0OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1578517581165-61ec5ab27a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyNTQ0MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      platforms: [
        {
          platform: "instagram",
          postId: "IG-12347",
          status: "published",
          publishedAt: "2026-03-02 9:00 AM",
          metrics: { views: 15600, likes: 1240, shares: 78, comments: 92 },
        },
        {
          platform: "facebook",
          postId: "FB-67892",
          status: "published",
          publishedAt: "2026-03-02 9:05 AM",
          metrics: { views: 7800, likes: 420, shares: 34, comments: 28 },
        },
      ],
      campaign: "Brand Awareness Campaign",
      publishedAt: "2026-03-02",
      totalEngagement: 1892,
    },
    {
      id: "POST-004",
      title: "Customer Success Story - Tech Startup",
      content:
        "💼 How TechStart Inc. increased productivity by 40% using our platform. Read their success story and discover the power of automation...",
      images: [
        "https://images.unsplash.com/photo-1575671883877-71e6519c7570?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHRlc3RpbW9uaWFsJTIwYnVzaW5lc3MlMjBzdWNjZXNzfGVufDF8fHx8MTc3MjYzNTAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1760655487414-458e27965e89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwcHJvZHVjdCUyMGlubm92YXRpb258ZW58MXx8fHwxNzcyNjM1MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      platforms: [
        {
          platform: "linkedin",
          postId: "LI-54322",
          status: "published",
          publishedAt: "2026-03-01 11:00 AM",
          metrics: { views: 18900, likes: 1560, shares: 145, comments: 203 },
        },
        {
          platform: "twitter",
          postId: "TW-98766",
          status: "published",
          publishedAt: "2026-03-01 11:10 AM",
          metrics: { views: 6700, likes: 380, shares: 67, comments: 42 },
        },
      ],
      campaign: "Case Study Series",
      publishedAt: "2026-03-01",
      totalEngagement: 2397,
    },
    {
      id: "POST-005",
      title: "Weekly Tips: Maximizing Productivity",
      content:
        "⏰ Productivity Tip of the Week: Use time-blocking to manage your day effectively. Dedicate specific hours to focused work...",
      images: [
        "https://images.unsplash.com/photo-1689001164659-aa239f92853e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aXZpdHklMjB0aXBzJTIwd29ya3NwYWNlJTIwZGVza3xlbnwxfHx8fDE3NzI2MzQ5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      platforms: [
        {
          platform: "instagram",
          postId: "IG-12348",
          status: "published",
          publishedAt: "2026-02-28 3:00 PM",
          metrics: { views: 8400, likes: 590, shares: 28, comments: 34 },
        },
        {
          platform: "facebook",
          postId: "FB-67893",
          status: "published",
          publishedAt: "2026-02-28 3:05 PM",
          metrics: { views: 5200, likes: 310, shares: 19, comments: 22 },
        },
        {
          platform: "email",
          postId: "EM-11111",
          status: "published",
          publishedAt: "2026-02-28 3:00 PM",
          metrics: { views: 3420, likes: 0, shares: 0, comments: 0 },
        },
      ],
      campaign: "Content Marketing Series",
      publishedAt: "2026-02-28",
      totalEngagement: 1003,
    },
  ];

  const platforms = [
    { id: "all", name: "All Platforms", icon: Filter, color: "bg-gray-600" },
    { id: "instagram", name: "Instagram", icon: Instagram, color: "bg-pink-500" },
    { id: "facebook", name: "Facebook", icon: Facebook, color: "bg-blue-600" },
    { id: "twitter", name: "Twitter", icon: Twitter, color: "bg-blue-400" },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "bg-blue-700" },
    { id: "youtube", name: "YouTube", icon: Youtube, color: "bg-red-600" },
    { id: "email", name: "Email", icon: Mail, color: "bg-gray-700" },
  ];

  const getPlatformIcon = (platform: string) => {
    const p = platforms.find((p) => p.id === platform);
    if (!p) return Filter;
    return p.icon;
  };

  const getPlatformColor = (platform: string) => {
    const p = platforms.find((p) => p.id === platform);
    return p?.color || "bg-gray-500";
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.campaign.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPlatform =
      selectedPlatform === "all" ||
      post.platforms.some((p) => p.platform === selectedPlatform);

    return matchesSearch && matchesPlatform;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Published Contents</h1>
        <p className="text-sm text-gray-600 mt-1">Monitor and manage your published posts across all platforms</p>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search posts, campaigns, or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Platform Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isSelected = selectedPlatform === platform.id;
              return (
                <Button
                  key={platform.id}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedPlatform(platform.id)}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{platform.name}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Posts</span>
            <Eye className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{filteredPosts.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Engagement</span>
            <Heart className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {filteredPosts.reduce((acc, post) => acc + post.totalEngagement, 0).toLocaleString()}
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Active Platforms</span>
            <Share2 className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {new Set(filteredPosts.flatMap((p) => p.platforms.map((pl) => pl.platform))).size}
          </p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Avg Engagement</span>
            <TrendingUp className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {filteredPosts.length > 0
              ? Math.round(
                  filteredPosts.reduce((acc, post) => acc + post.totalEngagement, 0) /
                    filteredPosts.length
                )
              : 0}
          </p>
        </Card>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts found</h3>
              <p className="text-sm text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          </Card>
        ) : (
          filteredPosts.map((post) => (
            <Card key={post.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Images Row */}
                {post.images && post.images.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {post.images.map((image, idx) => (
                      <img
                        key={idx}
                        src={image}
                        alt={`${post.title} - Image ${idx + 1}`}
                        className="w-32 h-32 object-cover rounded-lg flex-shrink-0 border border-gray-200"
                      />
                    ))}
                  </div>
                )}

                {/* Post Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Link
                        to={`/published-contents/${post.id}`}
                        className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        {post.title}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {post.publishedAt} • {post.campaign}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>

                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">{post.content}</p>

                  {/* Platforms */}
                  <div className="flex flex-wrap gap-2">
                    {post.platforms.map((platform) => {
                      const Icon = getPlatformIcon(platform.platform);
                      const color = getPlatformColor(platform.platform);
                      return (
                        <div
                          key={platform.postId}
                          className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <div className={`w-5 h-5 ${color} rounded flex items-center justify-center`}>
                            <Icon className="w-3 h-3 text-white" />
                          </div>
                          <StatusBadge status={platform.status}>
                            {platform.status}
                          </StatusBadge>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Metrics */}
                <div className="lg:w-64 flex flex-row lg:flex-col gap-4">
                  <div className="flex-1 text-center p-3 bg-gray-50 rounded-lg">
                    <Eye className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {post.platforms
                        .reduce((acc, p) => acc + p.metrics.views, 0)
                        .toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Views</p>
                  </div>
                  <div className="flex-1 text-center p-3 bg-gray-50 rounded-lg">
                    <Heart className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {post.platforms
                        .reduce((acc, p) => acc + p.metrics.likes, 0)
                        .toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Likes</p>
                  </div>
                  <div className="flex-1 text-center p-3 bg-gray-50 rounded-lg">
                    <MessageCircle className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-lg font-semibold text-gray-900">
                      {post.platforms.reduce((acc, p) => acc + p.metrics.comments, 0)}
                    </p>
                    <p className="text-xs text-gray-500">Comments</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                <Link to={`/published-contents/${post.id}`}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </Link>
                <Link to={`/published-contents/${post.id}/replies`}>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Manage Replies
                  </Button>
                </Link>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}