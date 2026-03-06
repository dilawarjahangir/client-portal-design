import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Palette,
  FileText,
  FolderOpen,
  CalendarDays,
  Send,
  CheckCircle,
  Megaphone,
  Inbox as InboxIcon,
  BarChart3,
  Plug,
  Users,
  Bell,
  CreditCard,
  Settings as SettingsIcon,
  Menu,
  ChevronDown,
  Building2,
  Workflow,
  FileCheck,
  User,
  LogOut,
  HelpCircle,
  Shield,
  Plus,
  Check,
  Clock,
  AlertCircle,
  MessageCircle,
  Target,
  X,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";
import { StatusBadge } from "../dashboard/StatusBadge";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Brand Kit", href: "/brand-kit", icon: Palette },
  { name: "Templates", href: "/templates", icon: FileText },
  { name: "Content Library", href: "/content-library", icon: FolderOpen },
  { name: "Calendar", href: "/calendar", icon: CalendarDays },
  { name: "Publish Runs", href: "/publish-runs", icon: Send },
  { name: "Published Contents", href: "/published-contents", icon: FileCheck },
  { name: "Approvals", href: "/approvals", icon: CheckCircle },
  { name: "Campaigns", href: "/campaigns", icon: Megaphone },
  { name: "Inbox", href: "/inbox", icon: InboxIcon },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Integrations", href: "/integrations", icon: Plug },
  { name: "Team & Roles", href: "/team-roles", icon: Users },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: SettingsIcon },
];

const organizations = [
  {
    id: "1",
    name: "Acme Marketing Co.",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    role: "Owner",
  },
  {
    id: "2",
    name: "Tech Innovations Inc.",
    logo: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop",
    role: "Admin",
  },
  {
    id: "3",
    name: "Creative Studio Ltd.",
    logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop",
    role: "Content Manager",
  },
];

const notifications = [
  {
    id: 1,
    type: "approval",
    title: "New campaign awaiting approval",
    message: "Spring Marketing Campaign submitted by Sarah Chen",
    time: "5 min ago",
    read: false,
    icon: CheckCircle,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    id: 2,
    type: "comment",
    title: "New comment on your post",
    message: "Mike Johnson commented on Premium Wireless Headphones Launch",
    time: "30 min ago",
    read: false,
    icon: MessageCircle,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    id: 3,
    type: "success",
    title: "Post published successfully",
    message: "Your scheduled post has been published to Instagram",
    time: "2 hours ago",
    read: true,
    icon: Check,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    id: 4,
    type: "warning",
    title: "Integration issue detected",
    message: "Twitter connection failed. Please reconnect.",
    time: "3 hours ago",
    read: false,
    icon: AlertCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    id: 5,
    type: "campaign",
    title: "Campaign milestone reached",
    message: "Product Marketing Q1 reached 100k impressions",
    time: "1 day ago",
    read: true,
    icon: Target,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
];

export function DashboardLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentOrg, setCurrentOrg] = useState(organizations[0]);
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationList, setNotificationList] = useState(notifications);

  const orgDropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (orgDropdownRef.current && !orgDropdownRef.current.contains(event.target as Node)) {
        setShowOrgDropdown(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notificationList.filter((n) => !n.read).length;

  const markAsRead = (id: number) => {
    setNotificationList(
      notificationList.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotificationList(notificationList.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotificationList(notificationList.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center h-16 px-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">SRC</span>
              </div>
              <span className="font-semibold text-gray-900">SRC-Assistant</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-1",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User flow link at bottom */}
          <div className="border-t border-gray-200 p-3">
            <Link
              to="/user-flow"
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                location.pathname === "/user-flow"
                  ? "bg-purple-50 text-purple-700"
                  : "text-gray-700 hover:bg-gray-50"
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <Workflow className="w-5 h-5" />
              User Flow Demo
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 h-16">
          <div className="flex items-center justify-between h-full px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>

              {/* Org/Project Switcher */}
              <div className="relative" ref={orgDropdownRef}>
                <button
                  onClick={() => setShowOrgDropdown(!showOrgDropdown)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={currentOrg.logo}
                    alt={currentOrg.name}
                    className="w-6 h-6 rounded object-cover"
                  />
                  <span className="font-medium text-gray-900 hidden sm:inline">
                    {currentOrg.name}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-gray-600 transition-transform",
                      showOrgDropdown && "transform rotate-180"
                    )}
                  />
                </button>

                {/* Organization Dropdown */}
                {showOrgDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-xs font-semibold text-gray-600 uppercase">
                        Switch Organization
                      </p>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {organizations.map((org) => (
                        <button
                          key={org.id}
                          onClick={() => {
                            setCurrentOrg(org);
                            setShowOrgDropdown(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                          <img
                            src={org.logo}
                            alt={org.name}
                            className="w-10 h-10 rounded object-cover"
                          />
                          <div className="flex-1 text-left">
                            <p className="font-medium text-gray-900">{org.name}</p>
                            <p className="text-xs text-gray-600">{org.role}</p>
                          </div>
                          {currentOrg.id === org.id && (
                            <Check className="w-5 h-5 text-blue-600" />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 px-4 py-2">
                      <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        <Plus className="w-4 h-4" />
                        Add Organization
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </Button>

                {/* Notifications Panel */}
                {showNotifications && (
                  <div className="absolute top-full right-0 mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-[600px] flex flex-col">
                    <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                        {unreadCount > 0 && (
                          <p className="text-xs text-gray-600">
                            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
                          </p>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>
                    <div className="overflow-y-auto flex-1">
                      {notificationList.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-sm text-gray-600">No notifications</p>
                        </div>
                      ) : (
                        notificationList.map((notification) => {
                          const Icon = notification.icon;
                          return (
                            <div
                              key={notification.id}
                              className={cn(
                                "px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors relative group",
                                !notification.read && "bg-blue-50/50"
                              )}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={cn(
                                    "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                                    notification.bgColor
                                  )}
                                >
                                  <Icon className={cn("w-5 h-5", notification.color)} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2">
                                    <p className="text-sm font-medium text-gray-900">
                                      {notification.title}
                                    </p>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        deleteNotification(notification.id);
                                      }}
                                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                      <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                                    </button>
                                  </div>
                                  <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <Clock className="w-3 h-3 text-gray-400" />
                                    <p className="text-xs text-gray-500">{notification.time}</p>
                                    {!notification.read && (
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          markAsRead(notification.id);
                                        }}
                                        className="text-xs text-blue-600 hover:text-blue-700 ml-auto"
                                      >
                                        Mark as read
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                    <div className="border-t border-gray-200 px-4 py-3">
                      <Link
                        to="/notifications"
                        onClick={() => setShowNotifications(false)}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        View all notifications →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="relative" ref={userDropdownRef}>
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">JD</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-gray-600 hidden sm:block transition-transform",
                      showUserDropdown && "transform rotate-180"
                    )}
                  />
                </button>

                {/* User Dropdown */}
                {showUserDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="font-medium text-gray-900">John Doe</p>
                      <p className="text-sm text-gray-600">john.doe@acme.com</p>
                      <div className="mt-2">
                        <StatusBadge status="success">Business Owner</StatusBadge>
                      </div>
                    </div>
                    <div className="py-2">
                      <Link
                        to="/settings"
                        onClick={() => setShowUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setShowUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <SettingsIcon className="w-4 h-4" />
                        Settings
                      </Link>
                      <Link
                        to="/team-roles"
                        onClick={() => setShowUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Shield className="w-4 h-4" />
                        Team & Roles
                      </Link>
                      <Link
                        to="/billing"
                        onClick={() => setShowUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <CreditCard className="w-4 h-4" />
                        Billing
                      </Link>
                    </div>
                    <div className="border-t border-gray-200 py-2">
                      <button className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors w-full">
                        <HelpCircle className="w-4 h-4" />
                        Help & Support
                      </button>
                      <button className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full">
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
