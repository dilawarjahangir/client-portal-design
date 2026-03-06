import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  List,
  LayoutGrid,
  Clock,
  Filter,
  X,
  Edit,
  Trash2,
  Eye,
  Copy,
  Share2,
  MoreVertical,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PlatformChip } from "../components/dashboard/PlatformChip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useSnackbar } from "notistack";

// Mock data for posts
const allPosts = [
  {
    id: 1,
    day: 1,
    title: "Spring Sale Announcement",
    platform: "instagram" as const,
    status: "scheduled" as const,
    time: "10:00 AM",
    date: "Mar 1, 2026",
    content: "Exciting spring sale! Get up to 50% off on selected items. Shop now!",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400",
    campaign: "Spring Campaign 2026",
    author: "Sarah Johnson",
  },
  {
    id: 2,
    day: 1,
    title: "Product Feature Highlight",
    platform: "linkedin" as const,
    status: "scheduled" as const,
    time: "2:00 PM",
    date: "Mar 1, 2026",
    content: "Introducing our latest feature that helps teams collaborate better.",
    campaign: "Product Launch",
    author: "Mike Chen",
  },
  {
    id: 3,
    day: 3,
    title: "Customer Testimonial",
    platform: "facebook" as const,
    status: "scheduled" as const,
    time: "11:00 AM",
    date: "Mar 3, 2026",
    content: "Hear what our customers have to say about their experience with us!",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400",
    campaign: "Social Proof Campaign",
    author: "Emily Rodriguez",
  },
  {
    id: 4,
    day: 5,
    title: "Behind the Scenes Video",
    platform: "tiktok" as const,
    status: "draft" as const,
    time: "3:00 PM",
    date: "Mar 5, 2026",
    content: "Take a peek at how we create our amazing products!",
    campaign: "Brand Awareness",
    author: "Sarah Johnson",
  },
  {
    id: 5,
    day: 5,
    title: "Weekly Newsletter",
    platform: "twitter" as const,
    status: "scheduled" as const,
    time: "9:00 AM",
    date: "Mar 5, 2026",
    content: "This week's top stories and updates from our team.",
    campaign: "Newsletter Series",
    author: "Mike Chen",
  },
  {
    id: 6,
    day: 8,
    title: "Industry News Commentary",
    platform: "linkedin" as const,
    status: "pending" as const,
    time: "1:00 PM",
    date: "Mar 8, 2026",
    content: "Our take on the latest industry trends and developments.",
    campaign: "Thought Leadership",
    author: "Emily Rodriguez",
  },
  {
    id: 7,
    day: 10,
    title: "Product Tutorial",
    platform: "youtube" as const,
    status: "scheduled" as const,
    time: "12:00 PM",
    date: "Mar 10, 2026",
    content: "Learn how to get the most out of our product with this tutorial.",
    campaign: "Educational Content",
    author: "Sarah Johnson",
  },
  {
    id: 8,
    day: 10,
    title: "User Generated Content",
    platform: "instagram" as const,
    status: "scheduled" as const,
    time: "5:00 PM",
    date: "Mar 10, 2026",
    content: "Featuring amazing content created by our community!",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400",
    campaign: "UGC Campaign",
    author: "Mike Chen",
  },
  {
    id: 9,
    day: 12,
    title: "Team Spotlight",
    platform: "facebook" as const,
    status: "draft" as const,
    time: "10:00 AM",
    date: "Mar 12, 2026",
    content: "Meet the amazing people behind our success!",
    campaign: "Team Culture",
    author: "Emily Rodriguez",
  },
  {
    id: 10,
    day: 15,
    title: "Mid-Month Campaign Push",
    platform: "twitter" as const,
    status: "scheduled" as const,
    time: "2:00 PM",
    date: "Mar 15, 2026",
    content: "Halfway through the month - here's what we've accomplished!",
    campaign: "Spring Campaign 2026",
    author: "Sarah Johnson",
  },
  {
    id: 11,
    day: 15,
    title: "Flash Sale Alert",
    platform: "instagram" as const,
    status: "scheduled" as const,
    time: "4:00 PM",
    date: "Mar 15, 2026",
    content: "⚡ Flash Sale! 24 hours only - Don't miss out!",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400",
    campaign: "Spring Campaign 2026",
    author: "Mike Chen",
  },
  {
    id: 12,
    day: 18,
    title: "Customer Success Story",
    platform: "linkedin" as const,
    status: "scheduled" as const,
    time: "11:00 AM",
    date: "Mar 18, 2026",
    content: "How Company X achieved 200% growth using our platform.",
    campaign: "Case Studies",
    author: "Emily Rodriguez",
  },
  {
    id: 13,
    day: 20,
    title: "Product Update Announcement",
    platform: "twitter" as const,
    status: "pending" as const,
    time: "9:00 AM",
    date: "Mar 20, 2026",
    content: "We've just released exciting new features! Check them out.",
    campaign: "Product Launch",
    author: "Sarah Johnson",
  },
];

export function Calendar() {
  const { enqueueSnackbar } = useSnackbar();
  const [view, setView] = useState<"month" | "week" | "list" | "agenda">("month");
  const [currentMonth] = useState("March 2026");
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [showDateDetail, setShowDateDetail] = useState(false);
  const [showPostDetail, setShowPostDetail] = useState(false);
  const [showEditPost, setShowEditPost] = useState(false);

  const daysInMonth = 31;
  const startDay = 6; // Saturday
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleDateClick = (day: number) => {
    setSelectedDate(day);
    setShowDateDetail(true);
  };

  const handlePostClick = (post: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedPost(post);
    setShowPostDetail(true);
  };

  const handleEditPost = () => {
    setShowPostDetail(false);
    setShowEditPost(true);
  };

  const handleDeletePost = () => {
    enqueueSnackbar(`Post "${selectedPost?.title}" deleted successfully`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setShowPostDetail(false);
  };

  const handleDuplicatePost = () => {
    enqueueSnackbar(`Post "${selectedPost?.title}" duplicated`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setShowPostDetail(false);
  };

  const getPostsForDate = (day: number) => {
    return allPosts.filter((post) => post.day === day);
  };

  const getPostsForWeek = (weekStart: number) => {
    return allPosts.filter((post) => post.day >= weekStart && post.day < weekStart + 7);
  };

  // Week view data
  const weeks = [];
  let currentWeek = [];
  let weekDay = 1 - startDay;

  for (let i = 0; i < 42; i++) {
    if (weekDay >= 1 && weekDay <= daysInMonth) {
      currentWeek.push(weekDay);
    } else {
      currentWeek.push(null);
    }

    if ((i + 1) % 7 === 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    weekDay++;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Content Calendar</h1>
          <p className="text-sm text-gray-600 mt-1">
            Plan and schedule your content across all platforms
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Post
        </Button>
      </div>

      {/* Calendar Controls */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <h2 className="text-lg font-semibold text-gray-900 min-w-[140px] text-center">
              {currentMonth}
            </h2>
            <Button variant="outline" size="icon">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={view === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("month")}
            >
              <CalendarIcon className="w-4 h-4 mr-2" />
              Month
            </Button>
            <Button
              variant={view === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("week")}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              Week
            </Button>
            <Button
              variant={view === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("list")}
            >
              <List className="w-4 h-4 mr-2" />
              List
            </Button>
            <Button
              variant={view === "agenda" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("agenda")}
            >
              <Clock className="w-4 h-4 mr-2" />
              Agenda
            </Button>
            <div className="h-6 w-px bg-gray-300 mx-1" />
            <Button variant="outline" size="sm">
              Today
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </Card>

      {/* Month View */}
      {view === "month" && (
        <Card className="p-6 overflow-x-auto">
          <div className="min-w-[700px]">
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center text-sm font-semibold text-gray-700 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: startDay }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="aspect-square border border-gray-100 rounded-lg bg-gray-50"
                />
              ))}

              {/* Days with content */}
              {days.map((day) => {
                const dayPosts = getPostsForDate(day);
                const isToday = day === 4;

                return (
                  <div
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`aspect-square border rounded-lg p-2 cursor-pointer hover:border-blue-400 hover:shadow-md transition-all ${
                      isToday
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="flex flex-col h-full">
                      <div
                        className={`text-sm font-semibold mb-2 ${
                          isToday ? "text-blue-600" : "text-gray-900"
                        }`}
                      >
                        {day}
                        {dayPosts.length > 0 && (
                          <span className="ml-1 text-xs text-white bg-blue-600 rounded-full px-1.5 py-0.5">
                            {dayPosts.length}
                          </span>
                        )}
                      </div>
                      {dayPosts.length > 0 && (
                        <div className="space-y-1 flex-1 overflow-hidden">
                          {dayPosts.slice(0, 2).map((post) => (
                            <div
                              key={post.id}
                              onClick={(e) => handlePostClick(post, e)}
                              className="text-xs p-1.5 rounded bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 cursor-pointer transition-all border border-blue-200 hover:border-blue-300"
                            >
                              <div className="flex items-center gap-1 mb-1">
                                <PlatformChip platform={post.platform} className="text-[10px] px-1" />
                                <span className="text-gray-600 text-[10px]">{post.time}</span>
                              </div>
                              <div className="font-medium text-gray-900 truncate text-[11px]">
                                {post.title}
                              </div>
                            </div>
                          ))}
                          {dayPosts.length > 2 && (
                            <div className="text-xs text-blue-600 font-medium text-center py-1">
                              +{dayPosts.length - 2} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* Week View */}
      {view === "week" && (
        <Card className="p-6 overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="text-sm font-semibold text-gray-700 mb-4">Week of March 1-7, 2026</div>
            {/* Time slots */}
            <div className="grid grid-cols-8 gap-2">
              <div className="text-sm font-semibold text-gray-600">Time</div>
              {["Sun 1", "Mon 2", "Tue 3", "Wed 4", "Thu 5", "Fri 6", "Sat 7"].map((day) => (
                <div key={day} className="text-sm font-semibold text-gray-900 text-center">
                  {day}
                </div>
              ))}

              {/* Hour rows */}
              {[
                "8 AM",
                "9 AM",
                "10 AM",
                "11 AM",
                "12 PM",
                "1 PM",
                "2 PM",
                "3 PM",
                "4 PM",
                "5 PM",
              ].map((hour) => (
                <>
                  <div key={hour} className="text-xs text-gray-600 py-4">
                    {hour}
                  </div>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => {
                    const dayPosts = getPostsForDate(day);
                    const hourPosts = dayPosts.filter((p) => p.time.includes(hour.split(" ")[0]));

                    return (
                      <div
                        key={`${hour}-${day}`}
                        className="border border-gray-100 rounded p-1 min-h-[60px] hover:bg-gray-50 transition-colors"
                      >
                        {hourPosts.map((post) => (
                          <div
                            key={post.id}
                            onClick={(e) => handlePostClick(post, e)}
                            className="text-xs p-2 rounded bg-blue-100 hover:bg-blue-200 cursor-pointer mb-1 border border-blue-300"
                          >
                            <div className="font-medium text-gray-900 mb-1">{post.time}</div>
                            <div className="text-gray-700 truncate">{post.title}</div>
                            <PlatformChip platform={post.platform} className="mt-1 text-[10px]" />
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* List View */}
      {view === "list" && (
        <Card className="p-6">
          <div className="space-y-4">
            {allPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => handlePostClick(post, new MouseEvent("click") as any)}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{post.title}</h4>
                      <StatusBadge status={post.status}>{post.status}</StatusBadge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <PlatformChip platform={post.platform} />
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.time}</span>
                      {post.campaign && (
                        <>
                          <span>•</span>
                          <span className="text-blue-600">{post.campaign}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Agenda View */}
      {view === "agenda" && (
        <div className="space-y-4">
          {[1, 3, 5, 8, 10, 12, 15, 18, 20].map((day) => {
            const dayPosts = getPostsForDate(day);
            if (dayPosts.length === 0) return null;

            return (
              <Card key={day} className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-lg flex flex-col items-center justify-center">
                    <div className="text-xs font-medium">MAR</div>
                    <div className="text-2xl font-bold">{day}</div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {new Date(2026, 2, day).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}
                    </h3>
                    <p className="text-sm text-gray-600">{dayPosts.length} scheduled posts</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {dayPosts.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => handlePostClick(post, new MouseEvent("click") as any)}
                      className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                    >
                      <div className="text-sm font-medium text-gray-600 min-w-[70px]">
                        {post.time}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{post.title}</h4>
                          <PlatformChip platform={post.platform} />
                          <StatusBadge status={post.status}>{post.status}</StatusBadge>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">{post.content}</p>
                        {post.campaign && (
                          <div className="mt-2 text-xs text-blue-600">
                            Campaign: {post.campaign}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <StatusBadge status="scheduled">Scheduled</StatusBadge>
          <span className="text-gray-600">Ready to publish</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status="draft">Draft</StatusBadge>
          <span className="text-gray-600">In progress</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status="pending">Pending</StatusBadge>
          <span className="text-gray-600">Awaiting approval</span>
        </div>
      </div>

      {/* Date Detail Modal */}
      <Dialog open={showDateDetail} onOpenChange={setShowDateDetail}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedDate &&
                new Date(2026, 2, selectedDate).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
            </DialogTitle>
            <DialogDescription>
              {selectedDate && getPostsForDate(selectedDate).length} scheduled posts
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {selectedDate &&
              getPostsForDate(selectedDate).map((post) => (
                <div
                  key={post.id}
                  onClick={() => handlePostClick(post, new MouseEvent("click") as any)}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-gray-900">{post.title}</h4>
                        <StatusBadge status={post.status}>{post.status}</StatusBadge>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <PlatformChip platform={post.platform} />
                        <span>•</span>
                        <Clock className="w-4 h-4" />
                        <span>{post.time}</span>
                        <span>•</span>
                        <span>{post.author}</span>
                      </div>
                    </div>
                  </div>
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover rounded-lg mb-3"
                    />
                  )}
                  <p className="text-sm text-gray-700 mb-2">{post.content}</p>
                  {post.campaign && (
                    <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                      Campaign: {post.campaign}
                    </div>
                  )}
                </div>
              ))}

            {selectedDate && getPostsForDate(selectedDate).length === 0 && (
              <div className="text-center py-12">
                <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No posts scheduled for this date</p>
                <Button className="mt-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Post
                </Button>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDateDetail(false)}>
              Close
            </Button>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Schedule Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Post Detail Modal */}
      <Dialog open={showPostDetail} onOpenChange={setShowPostDetail}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Post Details</DialogTitle>
          </DialogHeader>

          {selectedPost && (
            <div className="space-y-4">
              {/* Post Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {selectedPost.title}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <PlatformChip platform={selectedPost.platform} />
                    <StatusBadge status={selectedPost.status}>{selectedPost.status}</StatusBadge>
                    <span className="text-sm text-gray-600">
                      {selectedPost.date} at {selectedPost.time}
                    </span>
                  </div>
                </div>
              </div>

              {/* Post Image */}
              {selectedPost.image && (
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              )}

              {/* Post Content */}
              <div>
                <Label>Content</Label>
                <p className="mt-2 text-gray-700 whitespace-pre-wrap">{selectedPost.content}</p>
              </div>

              {/* Post Metadata */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-1">Author</p>
                  <p className="text-sm text-gray-900">{selectedPost.author}</p>
                </div>
                {selectedPost.campaign && (
                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase mb-1">Campaign</p>
                    <p className="text-sm text-blue-600 cursor-pointer hover:underline">
                      {selectedPost.campaign}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-1">
                    Scheduled For
                  </p>
                  <p className="text-sm text-gray-900">
                    {selectedPost.date} at {selectedPost.time}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-1">Status</p>
                  <StatusBadge status={selectedPost.status}>{selectedPost.status}</StatusBadge>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <div className="flex gap-2 flex-1">
              <Button variant="outline" size="sm" onClick={handleDuplicatePost}>
                <Copy className="w-4 h-4 mr-2" />
                Duplicate
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowPostDetail(false)}>
                Close
              </Button>
              <Button variant="outline" size="sm" onClick={handleEditPost}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" size="sm" onClick={handleDeletePost}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Post Modal */}
      <Dialog open={showEditPost} onOpenChange={setShowEditPost}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Post</DialogTitle>
            <DialogDescription>Make changes to your scheduled post</DialogDescription>
          </DialogHeader>

          {selectedPost && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-title">Title</Label>
                <Input id="edit-title" defaultValue={selectedPost.title} className="mt-1" />
              </div>

              <div>
                <Label htmlFor="edit-content">Content</Label>
                <Textarea
                  id="edit-content"
                  rows={4}
                  defaultValue={selectedPost.content}
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-date">Date</Label>
                  <Input id="edit-date" type="date" defaultValue="2026-03-01" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="edit-time">Time</Label>
                  <Input id="edit-time" type="time" defaultValue="10:00" className="mt-1" />
                </div>
              </div>

              <div>
                <Label htmlFor="edit-platform">Platform</Label>
                <select
                  id="edit-platform"
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm mt-1"
                  defaultValue={selectedPost.platform}
                >
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="twitter">Twitter</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="tiktok">TikTok</option>
                  <option value="youtube">YouTube</option>
                </select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditPost(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                enqueueSnackbar("Post updated successfully", {
                  variant: "success",
                  anchorOrigin: { vertical: "top", horizontal: "right" },
                });
                setShowEditPost(false);
              }}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
