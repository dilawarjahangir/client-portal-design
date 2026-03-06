import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { PlatformChip } from "../components/dashboard/PlatformChip";

export function Calendar() {
  const [view, setView] = useState<"month" | "week">("month");
  const [currentMonth] = useState("March 2026");

  // Mock calendar data
  const calendarEvents = [
    {
      day: 1,
      posts: [
        { title: "Spring Sale Announcement", platform: "instagram" as const, status: "scheduled" as const, time: "10:00 AM" },
        { title: "Product Feature Highlight", platform: "linkedin" as const, status: "scheduled" as const, time: "2:00 PM" },
      ],
    },
    {
      day: 3,
      posts: [
        { title: "Customer Testimonial", platform: "facebook" as const, status: "scheduled" as const, time: "11:00 AM" },
      ],
    },
    {
      day: 5,
      posts: [
        { title: "Behind the Scenes Video", platform: "tiktok" as const, status: "draft" as const, time: "3:00 PM" },
        { title: "Weekly Newsletter", platform: "twitter" as const, status: "scheduled" as const, time: "9:00 AM" },
      ],
    },
    {
      day: 8,
      posts: [
        { title: "Industry News Commentary", platform: "linkedin" as const, status: "pending" as const, time: "1:00 PM" },
      ],
    },
    {
      day: 10,
      posts: [
        { title: "Product Tutorial", platform: "youtube" as const, status: "scheduled" as const, time: "12:00 PM" },
        { title: "User Generated Content", platform: "instagram" as const, status: "scheduled" as const, time: "5:00 PM" },
      ],
    },
    {
      day: 12,
      posts: [
        { title: "Team Spotlight", platform: "facebook" as const, status: "draft" as const, time: "10:00 AM" },
      ],
    },
    {
      day: 15,
      posts: [
        { title: "Mid-Month Campaign Push", platform: "twitter" as const, status: "scheduled" as const, time: "2:00 PM" },
        { title: "Flash Sale Alert", platform: "instagram" as const, status: "scheduled" as const, time: "4:00 PM" },
      ],
    },
  ];

  const daysInMonth = 31;
  const startDay = 6; // Saturday
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Content Calendar</h1>
          <p className="text-sm text-gray-600 mt-1">Plan and schedule your content across all platforms</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Post
        </Button>
      </div>

      {/* Calendar Controls */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
          <div className="flex items-center gap-2">
            <Button
              variant={view === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("month")}
            >
              Month
            </Button>
            <Button
              variant={view === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("week")}
            >
              Week
            </Button>
            <Button variant="outline" size="sm">
              Today
            </Button>
          </div>
        </div>
      </Card>

      {/* Calendar Grid */}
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
              <div key={`empty-${i}`} className="aspect-square border border-gray-100 rounded-lg bg-gray-50" />
            ))}

            {/* Days with content */}
            {days.map((day) => {
              const dayEvents = calendarEvents.find((e) => e.day === day);
              const isToday = day === 23;

              return (
                <div
                  key={day}
                  className={`aspect-square border rounded-lg p-2 hover:border-blue-300 transition-colors ${
                    isToday ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex flex-col h-full">
                    <div className="text-sm font-semibold text-gray-900 mb-2">
                      {day}
                    </div>
                    {dayEvents && (
                      <div className="space-y-1 flex-1 overflow-hidden">
                        {dayEvents.posts.map((post, idx) => (
                          <div
                            key={idx}
                            className="text-xs p-1.5 rounded bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors border border-gray-200"
                          >
                            <div className="flex items-center gap-1 mb-1">
                              <PlatformChip platform={post.platform} className="text-[10px] px-1" />
                              <span className="text-gray-600 truncate flex-1">{post.time}</span>
                            </div>
                            <div className="font-medium text-gray-900 truncate">{post.title}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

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
    </div>
  );
}
