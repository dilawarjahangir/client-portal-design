import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Search, Send, Star, Archive, Trash2, Clock } from "lucide-react";
import { Input } from "../components/ui/input";
import { PlatformChip } from "../components/dashboard/PlatformChip";

export function Inbox() {
  const [selectedThread, setSelectedThread] = useState<number | null>(0);
  const [replyText, setReplyText] = useState("");

  const threads = [
    {
      id: 1,
      sender: "Jessica Martinez",
      platform: "instagram" as const,
      subject: "Question about your Spring Sale",
      preview: "Hi! I'm interested in the spring sale. Do you offer international shipping?",
      time: "10 min ago",
      unread: true,
      starred: false,
      messages: 3,
    },
    {
      id: 2,
      sender: "David Park",
      platform: "facebook" as const,
      subject: "Product inquiry - Smart Hub Pro",
      preview: "I saw your recent post about the Smart Hub Pro. Can you tell me more about...",
      time: "2 hours ago",
      unread: true,
      starred: true,
      messages: 2,
    },
    {
      id: 3,
      sender: "Amanda Foster",
      platform: "twitter" as const,
      subject: "Collaboration opportunity",
      preview: "We'd love to collaborate with your brand on an upcoming campaign...",
      time: "5 hours ago",
      unread: false,
      starred: false,
      messages: 5,
    },
    {
      id: 4,
      sender: "Robert Chen",
      platform: "linkedin" as const,
      subject: "Partnership proposal",
      preview: "I represent a B2B marketing firm and would like to discuss potential...",
      time: "1 day ago",
      unread: false,
      starred: false,
      messages: 1,
    },
  ];

  const selected = threads[selectedThread || 0];

  const conversationMessages = [
    {
      from: "Jessica Martinez",
      content: "Hi! I'm interested in the spring sale. Do you offer international shipping?",
      time: "10:05 AM",
      isClient: true,
    },
    {
      from: "You",
      content: "Hi Jessica! Thank you for your interest. Yes, we do offer international shipping to most countries.",
      time: "10:12 AM",
      isClient: false,
    },
    {
      from: "Jessica Martinez",
      content: "Great! What are the shipping costs to Canada?",
      time: "10:15 AM",
      isClient: true,
    },
  ];

  const suggestedReplies = [
    "Shipping to Canada starts at $15 for standard delivery (5-7 business days).",
    "Let me check our shipping rates for Canada and get back to you shortly.",
    "We offer free shipping on orders over $100 to Canada!",
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Inbox</h1>
          <p className="text-sm text-gray-600 mt-1">
            {threads.filter((t) => t.unread).length} unread messages
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search messages..." className="pl-10" />
        </div>
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Thread List */}
        <Card className="lg:col-span-4 p-4 max-h-[800px] overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <Button variant="outline" size="sm" className="flex-1">
              All
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
              Unread
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
              Starred
            </Button>
          </div>
          <div className="space-y-2">
            {threads.map((thread, idx) => (
              <div
                key={thread.id}
                onClick={() => setSelectedThread(idx)}
                className={`p-4 rounded-lg cursor-pointer transition-colors border ${
                  selectedThread === idx
                    ? "border-blue-500 bg-blue-50"
                    : thread.unread
                    ? "border-gray-200 bg-white"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <PlatformChip platform={thread.platform} />
                    {thread.starred && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                  </div>
                  <span className="text-xs text-gray-500">{thread.time}</span>
                </div>
                <h4
                  className={`text-sm mb-1 ${
                    thread.unread ? "font-semibold text-gray-900" : "font-medium text-gray-700"
                  }`}
                >
                  {thread.sender}
                </h4>
                <p className="text-xs text-gray-600 mb-1">{thread.subject}</p>
                <p className="text-xs text-gray-500 truncate">{thread.preview}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Conversation View */}
        <Card className="lg:col-span-5 p-6 flex flex-col max-h-[800px]">
          {selected && (
            <>
              {/* Thread Header */}
              <div className="pb-4 border-b border-gray-200 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <PlatformChip platform={selected.platform} />
                    <h2 className="text-lg font-semibold text-gray-900">
                      {selected.sender}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Star className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Archive className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{selected.subject}</p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {conversationMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.isClient ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.isClient
                          ? "bg-gray-100 text-gray-900"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      <p className="text-xs font-medium mb-1 opacity-80">{msg.from}</p>
                      <p className="text-sm">{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Box */}
              <div className="pt-4 border-t border-gray-200">
                <Textarea
                  placeholder="Type your reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="mb-3"
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm">
                    <Clock className="w-4 h-4 mr-2" />
                    Schedule
                  </Button>
                  <Button>
                    <Send className="w-4 h-4 mr-2" />
                    Send Reply
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>

        {/* Suggested Replies Panel */}
        <Card className="lg:col-span-3 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Suggested Replies
          </h3>
          <p className="text-xs text-gray-600 mb-4">
            AI-generated responses based on conversation context
          </p>
          <div className="space-y-3">
            {suggestedReplies.map((reply, idx) => (
              <div
                key={idx}
                onClick={() => setReplyText(reply)}
                className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <p className="text-sm text-gray-900">{reply}</p>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            Generate More
          </Button>
        </Card>
      </div>
    </div>
  );
}
