import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Switch } from "../components/ui/switch";
import { Checkbox } from "../components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  User,
  Building2,
  Bell,
  Shield,
  Globe,
  Palette,
  Key,
  CreditCard,
  Download,
  Trash2,
  Upload,
  Camera,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Lock,
  Smartphone,
  Monitor,
  Check,
  X,
  AlertTriangle,
  Eye,
  EyeOff,
  Copy,
  RefreshCw,
  LogOut,
  Zap,
  Settings as SettingsIcon,
  ChevronRight,
  Info,
  Star,
  Plus,
  ExternalLink,
  FileText,
  Receipt,
  ArrowUpRight,
  Edit,
} from "lucide-react";
import { useSnackbar } from "notistack";
import { StatusBadge } from "../components/dashboard/StatusBadge";

// Pricing plans configuration
const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    billingPeriod: "month",
    description: "Perfect for individuals and small teams getting started",
    features: [
      "5 social accounts",
      "50 posts per month",
      "3 team members",
      "Basic analytics",
      "Email support",
      "Content calendar",
    ],
    notIncluded: [
      "Advanced analytics",
      "Campaign management",
      "Priority support",
      "API access",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 99,
    billingPeriod: "month",
    description: "For growing businesses that need advanced features",
    features: [
      "20 social accounts",
      "Unlimited posts",
      "10 team members",
      "Advanced analytics",
      "Campaign management",
      "Priority email support",
      "Content approval workflow",
      "Brand kit",
      "Templates library",
    ],
    popular: true,
    notIncluded: ["API access", "Dedicated support"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 299,
    billingPeriod: "month",
    description: "For large organizations with advanced requirements",
    features: [
      "Unlimited social accounts",
      "Unlimited posts",
      "Unlimited team members",
      "Advanced analytics & reporting",
      "Campaign management",
      "Dedicated account manager",
      "Content approval workflow",
      "Custom integrations",
      "API access",
      "White-label options",
      "SLA guarantee",
      "Custom contracts",
    ],
  },
];

// Invoice data
const invoiceHistory = [
  {
    id: "INV-2026-003",
    date: "Mar 1, 2026",
    description: "Professional Plan - Monthly",
    amount: 99.0,
    status: "paid" as const,
    period: "Mar 1 - Mar 31, 2026",
    paymentMethod: "Visa ending in 4242",
    items: [
      { description: "Professional Plan (1 month)", quantity: 1, price: 99.0 },
    ],
  },
  {
    id: "INV-2026-002",
    date: "Feb 1, 2026",
    description: "Professional Plan - Monthly",
    amount: 99.0,
    status: "paid" as const,
    period: "Feb 1 - Feb 28, 2026",
    paymentMethod: "Visa ending in 4242",
    items: [
      { description: "Professional Plan (1 month)", quantity: 1, price: 99.0 },
    ],
  },
  {
    id: "INV-2026-001",
    date: "Jan 1, 2026",
    description: "Professional Plan - Monthly",
    amount: 99.0,
    status: "paid" as const,
    period: "Jan 1 - Jan 31, 2026",
    paymentMethod: "Visa ending in 4242",
    items: [
      { description: "Professional Plan (1 month)", quantity: 1, price: 99.0 },
    ],
  },
  {
    id: "INV-2025-012",
    date: "Dec 1, 2025",
    description: "Starter Plan - Monthly",
    amount: 29.0,
    status: "paid" as const,
    period: "Dec 1 - Dec 31, 2025",
    paymentMethod: "Visa ending in 4242",
    items: [{ description: "Starter Plan (1 month)", quantity: 1, price: 29.0 }],
  },
];

export function Settings() {
  const { enqueueSnackbar } = useSnackbar();
  const [activeTab, setActiveTab] = useState<
    | "profile"
    | "account"
    | "organization"
    | "notifications"
    | "security"
    | "preferences"
    | "api"
    | "billing"
  >("profile");

  // State for various settings
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [showCancelPlanModal, setShowCancelPlanModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("professional");
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  // Current plan
  const currentPlan = pricingPlans.find((p) => p.id === selectedPlan) || pricingPlans[1];

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState({
    postPublished: true,
    approvalRequired: true,
    campaignMilestone: true,
    teamActivity: false,
    weeklyReport: true,
    monthlyReport: true,
  });

  const [pushNotifications, setPushNotifications] = useState({
    postPublished: true,
    approvalRequired: true,
    comments: false,
    mentions: true,
  });

  // Security log
  const securityLog = [
    {
      id: 1,
      action: "Login",
      device: "Chrome on MacBook Pro",
      location: "San Francisco, CA",
      ip: "192.168.1.1",
      time: "2 hours ago",
      status: "success" as const,
    },
    {
      id: 2,
      action: "Password Changed",
      device: "Chrome on MacBook Pro",
      location: "San Francisco, CA",
      ip: "192.168.1.1",
      time: "1 day ago",
      status: "success" as const,
    },
    {
      id: 3,
      action: "Login Attempt",
      device: "Safari on iPhone",
      location: "New York, NY",
      ip: "192.168.2.5",
      time: "3 days ago",
      status: "failed" as const,
    },
    {
      id: 4,
      action: "Login",
      device: "Chrome on Windows",
      location: "San Francisco, CA",
      ip: "192.168.1.1",
      time: "1 week ago",
      status: "success" as const,
    },
  ];

  // API Keys
  const apiKeys = [
    {
      id: 1,
      name: "Production API Key",
      key: "sk_live_••••••••••••••••••••1234",
      created: "Jan 15, 2026",
      lastUsed: "2 hours ago",
      status: "active" as const,
    },
    {
      id: 2,
      name: "Development API Key",
      key: "sk_test_••••••••••••••••••••5678",
      created: "Feb 1, 2026",
      lastUsed: "1 day ago",
      status: "active" as const,
    },
  ];

  const handleSaveChanges = () => {
    enqueueSnackbar("Settings saved successfully!", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      enqueueSnackbar("Passwords do not match", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }
    enqueueSnackbar("Password changed successfully!", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setShowPasswordModal(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleEnable2FA = () => {
    setIs2FAEnabled(true);
    setShow2FAModal(false);
    enqueueSnackbar("Two-factor authentication enabled", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleCopyApiKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(true);
    enqueueSnackbar("API key copied to clipboard", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleUpgradePlan = (planId: string) => {
    setSelectedPlan(planId);
    setShowUpgradeModal(false);
    enqueueSnackbar(`Successfully upgraded to ${pricingPlans.find((p) => p.id === planId)?.name} plan!`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleViewInvoice = (invoice: any) => {
    setSelectedInvoice(invoice);
    setShowInvoiceModal(true);
  };

  const handleDownloadInvoice = (invoiceId: string) => {
    enqueueSnackbar(`Downloading invoice ${invoiceId}...`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "account", label: "Account", icon: SettingsIcon },
    { id: "organization", label: "Organization", icon: Building2 },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "preferences", label: "Preferences", icon: Palette },
    { id: "api", label: "API & Integrations", icon: Key },
    { id: "billing", label: "Billing", icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="space-y-6">
          {/* Profile Picture */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Profile Picture</h3>
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  JD
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-3">
                  Upload a new profile picture. JPG, PNG or GIF. Max size 5MB.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Personal Information */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first-name">First Name *</Label>
                  <Input id="first-name" defaultValue="John" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="last-name">Last Name *</Label>
                  <Input id="last-name" defaultValue="Doe" className="mt-1" />
                </div>
              </div>

              <div>
                <Label htmlFor="job-title">Job Title</Label>
                <Input
                  id="job-title"
                  defaultValue="Marketing Director"
                  className="mt-1"
                  placeholder="e.g., Marketing Manager"
                />
              </div>

              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  defaultValue="Passionate marketing professional with 10+ years of experience in digital marketing and brand strategy."
                  className="mt-1"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="phone" defaultValue="+1 (555) 123-4567" className="pl-10" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="location"
                      defaultValue="San Francisco, CA"
                      className="pl-10"
                      placeholder="City, State"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </div>
        </div>
      )}

      {/* Account Tab */}
      {activeTab === "account" && (
        <div className="space-y-6">
          {/* Email Address */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Email Address</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Primary Email *</Label>
                <div className="flex gap-3 mt-1">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="email" defaultValue="john.doe@acme.com" className="pl-10" />
                  </div>
                  <StatusBadge status="success">Verified</StatusBadge>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  This email is used for login and important notifications
                </p>
              </div>
            </div>
          </Card>

          {/* Password */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Password</h3>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">Password</p>
                <p className="text-xs text-gray-600 mt-1">Last changed 2 weeks ago</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setShowPasswordModal(true)}>
                <Lock className="w-4 h-4 mr-2" />
                Change Password
              </Button>
            </div>
          </Card>

          {/* Connected Sessions */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Active Sessions</h3>
            <div className="space-y-3">
              {[
                {
                  device: "Chrome on MacBook Pro",
                  location: "San Francisco, CA",
                  lastActive: "Active now",
                  current: true,
                },
                {
                  device: "Safari on iPhone 15",
                  location: "San Francisco, CA",
                  lastActive: "2 hours ago",
                  current: false,
                },
                {
                  device: "Chrome on Windows",
                  location: "New York, NY",
                  lastActive: "1 day ago",
                  current: false,
                },
              ].map((session, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      {session.device.includes("iPhone") ? (
                        <Smartphone className="w-5 h-5 text-gray-600" />
                      ) : (
                        <Monitor className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {session.device}
                        {session.current && (
                          <span className="ml-2 text-xs text-green-600 font-medium">
                            (This device)
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-600">
                        {session.location} • {session.lastActive}
                      </p>
                    </div>
                  </div>
                  {!session.current && (
                    <Button variant="ghost" size="sm" className="text-red-600">
                      <LogOut className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="p-6 border-2 border-red-200">
            <h3 className="font-semibold text-red-900 mb-4">Danger Zone</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-red-900">Delete Account</p>
                  <p className="text-xs text-red-700 mt-1">
                    Permanently delete your account and all associated data
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-300 text-red-600 hover:bg-red-100"
                  onClick={() => setShowDeleteModal(true)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Organization Tab */}
      {activeTab === "organization" && (
        <div className="space-y-6">
          {/* Organization Profile */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Organization Profile</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-6 mb-6">
                <img
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop"
                  alt="Organization"
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-3">
                    Upload organization logo. JPG or PNG. Max size 2MB.
                  </p>
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Logo
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="org-name">Organization Name *</Label>
                  <Input id="org-name" defaultValue="Acme Marketing Co." className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <select
                    id="industry"
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm mt-1"
                  >
                    <option>Marketing & Advertising</option>
                    <option>Technology</option>
                    <option>Retail & E-commerce</option>
                    <option>Healthcare</option>
                    <option>Finance</option>
                    <option>Education</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="org-description">Company Description</Label>
                <Textarea
                  id="org-description"
                  rows={3}
                  defaultValue="Full-service marketing automation platform helping B2B companies scale their content creation and distribution."
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="website">Website</Label>
                  <div className="relative mt-1">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="website"
                      defaultValue="https://acmemarketing.com"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="org-email">Contact Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="org-email"
                      defaultValue="contact@acmemarketing.com"
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="org-address">Business Address</Label>
                <Input
                  id="org-address"
                  defaultValue="123 Market St, San Francisco, CA 94103"
                  className="mt-1"
                />
              </div>
            </div>
          </Card>

          {/* Compliance & Safety */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Compliance & Safety</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Require approval for all posts</p>
                  <p className="text-xs text-gray-600">All content must be approved before publishing</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Enable content moderation</p>
                  <p className="text-xs text-gray-600">
                    Automatically flag potentially problematic content
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Require disclaimers</p>
                  <p className="text-xs text-gray-600">
                    Enforce disclaimer requirements for sponsored content
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Two-factor authentication</p>
                  <p className="text-xs text-gray-600">Require 2FA for all team members</p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="space-y-6">
          {/* Email Notifications */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Email Notifications</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Post Published</p>
                  <p className="text-xs text-gray-600">When your scheduled posts are published</p>
                </div>
                <Switch
                  checked={emailNotifications.postPublished}
                  onCheckedChange={(checked) =>
                    setEmailNotifications({ ...emailNotifications, postPublished: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Approval Required</p>
                  <p className="text-xs text-gray-600">When content needs your approval</p>
                </div>
                <Switch
                  checked={emailNotifications.approvalRequired}
                  onCheckedChange={(checked) =>
                    setEmailNotifications({ ...emailNotifications, approvalRequired: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Campaign Milestones</p>
                  <p className="text-xs text-gray-600">When campaigns reach important milestones</p>
                </div>
                <Switch
                  checked={emailNotifications.campaignMilestone}
                  onCheckedChange={(checked) =>
                    setEmailNotifications({ ...emailNotifications, campaignMilestone: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Team Activity</p>
                  <p className="text-xs text-gray-600">Updates on team member actions</p>
                </div>
                <Switch
                  checked={emailNotifications.teamActivity}
                  onCheckedChange={(checked) =>
                    setEmailNotifications({ ...emailNotifications, teamActivity: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Weekly Report</p>
                  <p className="text-xs text-gray-600">Weekly performance summary</p>
                </div>
                <Switch
                  checked={emailNotifications.weeklyReport}
                  onCheckedChange={(checked) =>
                    setEmailNotifications({ ...emailNotifications, weeklyReport: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Monthly Report</p>
                  <p className="text-xs text-gray-600">Monthly analytics and insights</p>
                </div>
                <Switch
                  checked={emailNotifications.monthlyReport}
                  onCheckedChange={(checked) =>
                    setEmailNotifications({ ...emailNotifications, monthlyReport: checked })
                  }
                />
              </div>
            </div>
          </Card>

          {/* Push Notifications */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">Push Notifications</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Post Published</p>
                  <p className="text-xs text-gray-600">Instant notification when posts go live</p>
                </div>
                <Switch
                  checked={pushNotifications.postPublished}
                  onCheckedChange={(checked) =>
                    setPushNotifications({ ...pushNotifications, postPublished: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Approval Required</p>
                  <p className="text-xs text-gray-600">Real-time approval notifications</p>
                </div>
                <Switch
                  checked={pushNotifications.approvalRequired}
                  onCheckedChange={(checked) =>
                    setPushNotifications({ ...pushNotifications, approvalRequired: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Comments</p>
                  <p className="text-xs text-gray-600">When someone comments on your posts</p>
                </div>
                <Switch
                  checked={pushNotifications.comments}
                  onCheckedChange={(checked) =>
                    setPushNotifications({ ...pushNotifications, comments: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Mentions</p>
                  <p className="text-xs text-gray-600">When someone mentions you</p>
                </div>
                <Switch
                  checked={pushNotifications.mentions}
                  onCheckedChange={(checked) =>
                    setPushNotifications({ ...pushNotifications, mentions: checked })
                  }
                />
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <div className="space-y-6">
          {/* Two-Factor Authentication */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Two-Factor Authentication (2FA)</h3>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    is2FAEnabled ? "bg-green-100" : "bg-gray-200"
                  }`}
                >
                  <Shield
                    className={`w-6 h-6 ${is2FAEnabled ? "text-green-600" : "text-gray-500"}`}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Two-factor authentication is{" "}
                    {is2FAEnabled ? (
                      <span className="text-green-600">enabled</span>
                    ) : (
                      <span className="text-gray-600">disabled</span>
                    )}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {is2FAEnabled
                      ? "Your account is protected with 2FA"
                      : "Add an extra layer of security to your account"}
                  </p>
                </div>
              </div>
              <Button
                variant={is2FAEnabled ? "outline" : "default"}
                size="sm"
                onClick={() => (is2FAEnabled ? setIs2FAEnabled(false) : setShow2FAModal(true))}
              >
                {is2FAEnabled ? "Disable" : "Enable 2FA"}
              </Button>
            </div>
          </Card>

          {/* Security Log */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Security Activity</h3>
            <div className="space-y-3">
              {securityLog.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        log.status === "success" ? "bg-green-100" : "bg-red-100"
                      }`}
                    >
                      {log.status === "success" ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{log.action}</p>
                      <p className="text-xs text-gray-600">
                        {log.device} • {log.location}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{log.time}</p>
                    </div>
                  </div>
                  <StatusBadge status={log.status === "success" ? "success" : "error"}>
                    {log.status}
                  </StatusBadge>
                </div>
              ))}
            </div>
          </Card>

          {/* Download Data */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Data & Privacy</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Download Your Data</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Export all your account data in JSON format
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === "preferences" && (
        <div className="space-y-6">
          {/* Regional Settings */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Regional Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <div className="relative mt-1">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    id="timezone"
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm pl-10"
                  >
                    <option>Pacific Time (PST)</option>
                    <option>Eastern Time (EST)</option>
                    <option>Central Time (CST)</option>
                    <option>Mountain Time (MST)</option>
                    <option>UTC</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="date-format">Date Format</Label>
                <div className="relative mt-1">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    id="date-format"
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm pl-10"
                  >
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="language">Language</Label>
                <div className="relative mt-1">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    id="language"
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm pl-10"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Portuguese</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Appearance */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Appearance</h3>
            <div className="space-y-4">
              <div>
                <Label>Theme</Label>
                <div className="grid grid-cols-3 gap-4 mt-2">
                  {[
                    { id: "light", label: "Light", icon: "☀️" },
                    { id: "dark", label: "Dark", icon: "🌙" },
                    { id: "auto", label: "Auto", icon: "⚙️" },
                  ].map((theme) => (
                    <div
                      key={theme.id}
                      className="border-2 border-blue-600 rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <div className="text-2xl mb-2">{theme.icon}</div>
                      <p className="text-sm font-medium text-gray-900">{theme.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Default Settings */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Default Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Auto-save drafts</p>
                  <p className="text-xs text-gray-600">Automatically save your work every 30 seconds</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">Keyboard shortcuts</p>
                  <p className="text-xs text-gray-600">Enable keyboard shortcuts for faster navigation</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Compact view</p>
                  <p className="text-xs text-gray-600">Show more content in a condensed layout</p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </div>
        </div>
      )}

      {/* API Tab */}
      {activeTab === "api" && (
        <div className="space-y-6">
          {/* API Keys */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">API Keys</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Manage your API keys for programmatic access
                </p>
              </div>
              <Button size="sm" onClick={() => setShowApiKeyModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create API Key
              </Button>
            </div>
            <div className="space-y-3">
              {apiKeys.map((key) => (
                <div
                  key={key.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-medium text-gray-900">{key.name}</p>
                      <StatusBadge status="success">{key.status}</StatusBadge>
                    </div>
                    <p className="text-sm text-gray-600 font-mono mb-2">{key.key}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Created: {key.created}</span>
                      <span>•</span>
                      <span>Last used: {key.lastUsed}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopyApiKey(key.key)}
                    >
                      {copiedKey ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* API Documentation */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">API Documentation</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">API Reference</p>
                    <p className="text-xs text-gray-600">Complete API documentation and examples</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </Card>

          {/* Webhooks */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Webhooks</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Configure webhooks to receive real-time updates
                </p>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Webhook
              </Button>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg text-center">
              <Zap className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-600">No webhooks configured</p>
            </div>
          </Card>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === "billing" && (
        <div className="space-y-6">
          {/* Current Plan Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Current Plan</h3>
              <Button variant="outline" size="sm" onClick={() => setShowUpgradeModal(true)}>
                <ArrowUpRight className="w-4 h-4 mr-2" />
                Change Plan
              </Button>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-2xl font-bold text-gray-900">{currentPlan.name}</h4>
                    <StatusBadge status="success">Active</StatusBadge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{currentPlan.description}</p>
                  <p className="text-sm text-gray-600">
                    ${currentPlan.price}/{currentPlan.billingPeriod} • Next billing: Apr 1, 2026
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-gray-900">${currentPlan.price}</p>
                  <p className="text-sm text-gray-600">per month</p>
                </div>
              </div>
              <div className="border-t border-blue-200 pt-4 mt-4">
                <p className="text-sm font-semibold text-gray-900 mb-3">Included Features:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {currentPlan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <Button onClick={() => setShowUpgradeModal(true)}>Upgrade Plan</Button>
              <Button variant="outline" onClick={() => setShowCancelPlanModal(true)}>
                Cancel Subscription
              </Button>
            </div>
          </Card>

          {/* Payment Methods */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Payment Methods</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPaymentMethodModal(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Payment Method
              </Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Visa ending in 4242</p>
                    <p className="text-sm text-gray-600">Expires 12/2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status="success">Default</StatusBadge>
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Billing History */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Billing History</h3>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download All
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Invoice
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Date
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Description
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Amount
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Status
                    </th>
                    <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {invoiceHistory.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleViewInvoice(invoice)}
                          className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                          {invoice.id}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{invoice.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{invoice.description}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">
                        ${invoice.amount.toFixed(2)}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status="success">Paid</StatusBadge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewInvoice(invoice)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadInvoice(invoice.id)}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Usage & Limits */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Current Usage</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Social Accounts</span>
                  <span className="text-sm text-gray-600">12 / 20</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Posts This Month</span>
                  <span className="text-sm text-gray-600">847 / Unlimited</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: "100%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Team Members</span>
                  <span className="text-sm text-gray-600">7 / 10</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: "70%" }}></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Upgrade Plan Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Choose Your Plan</DialogTitle>
            <DialogDescription>
              Select the plan that best fits your needs. You can upgrade or downgrade at any time.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Billing Period Toggle */}
            <div className="flex items-center justify-center gap-4 p-4 bg-gray-50 rounded-lg">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  billingPeriod === "monthly"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  billingPeriod === "yearly"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Yearly <span className="text-xs">(Save 20%)</span>
              </button>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan) => {
                const price =
                  billingPeriod === "yearly" ? Math.floor(plan.price * 0.8 * 12) : plan.price;
                const isCurrentPlan = currentPlan.id === plan.id;

                return (
                  <div
                    key={plan.id}
                    className={`relative border-2 rounded-lg p-6 ${
                      plan.popular
                        ? "border-blue-600 shadow-lg"
                        : isCurrentPlan
                        ? "border-green-600"
                        : "border-gray-200"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          MOST POPULAR
                        </span>
                      </div>
                    )}
                    {isCurrentPlan && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          CURRENT PLAN
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-6">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                      <div className="mb-2">
                        <span className="text-4xl font-bold text-gray-900">
                          ${billingPeriod === "yearly" ? Math.floor(plan.price * 0.8) : plan.price}
                        </span>
                        <span className="text-gray-600">/month</span>
                      </div>
                      {billingPeriod === "yearly" && (
                        <p className="text-sm text-gray-600">
                          Billed ${price} annually
                        </p>
                      )}
                      <p className="text-sm text-gray-600 mt-2">{plan.description}</p>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                      {plan.notIncluded?.map((feature, index) => (
                        <li key={`not-${index}`} className="flex items-start gap-2 opacity-50">
                          <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      disabled={isCurrentPlan}
                      onClick={() => handleUpgradePlan(plan.id)}
                    >
                      {isCurrentPlan
                        ? "Current Plan"
                        : pricingPlans.findIndex((p) => p.id === plan.id) >
                          pricingPlans.findIndex((p) => p.id === currentPlan.id)
                        ? "Upgrade"
                        : "Downgrade"}
                    </Button>
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex gap-2">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium mb-1">Need help choosing?</p>
                  <p>
                    Contact our sales team for a personalized demo and custom pricing options for
                    large teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Invoice Detail Modal */}
      <Dialog open={showInvoiceModal} onOpenChange={setShowInvoiceModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
          </DialogHeader>

          {selectedInvoice && (
            <div className="space-y-6">
              {/* Invoice Header */}
              <div className="flex items-start justify-between pb-4 border-b border-gray-200">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedInvoice.id}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Issued on {selectedInvoice.date}
                  </p>
                </div>
                <StatusBadge status="success">Paid</StatusBadge>
              </div>

              {/* Company Info */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-2">From</p>
                  <p className="font-semibold text-gray-900">SRC-Assistant</p>
                  <p className="text-sm text-gray-600">123 Business St</p>
                  <p className="text-sm text-gray-600">San Francisco, CA 94105</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Bill To</p>
                  <p className="font-semibold text-gray-900">Acme Marketing Co.</p>
                  <p className="text-sm text-gray-600">john.doe@acme.com</p>
                  <p className="text-sm text-gray-600">123 Market St</p>
                  <p className="text-sm text-gray-600">San Francisco, CA 94103</p>
                </div>
              </div>

              {/* Invoice Details */}
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase mb-2">
                  Invoice Details
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Period:</span>
                    <span className="text-gray-900">{selectedInvoice.period}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="text-gray-900">{selectedInvoice.paymentMethod}</span>
                  </div>
                </div>
              </div>

              {/* Line Items */}
              <div>
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left text-xs font-semibold text-gray-600 py-2">
                        Description
                      </th>
                      <th className="text-right text-xs font-semibold text-gray-600 py-2">Qty</th>
                      <th className="text-right text-xs font-semibold text-gray-600 py-2">
                        Price
                      </th>
                      <th className="text-right text-xs font-semibold text-gray-600 py-2">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((item: any, index: number) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-3 text-sm text-gray-900">{item.description}</td>
                        <td className="py-3 text-sm text-gray-900 text-right">
                          {item.quantity}
                        </td>
                        <td className="py-3 text-sm text-gray-900 text-right">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="py-3 text-sm font-medium text-gray-900 text-right">
                          ${(item.quantity * item.price).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total */}
              <div className="border-t-2 border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-gray-900">
                    ${selectedInvoice.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInvoiceModal(false)}>
              Close
            </Button>
            <Button onClick={() => handleDownloadInvoice(selectedInvoice?.id)}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Payment Method Modal */}
      <Dialog open={showPaymentMethodModal} onOpenChange={setShowPaymentMethodModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
            <DialogDescription>
              Add a new credit or debit card to your account
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="card-number">Card Number</Label>
              <Input
                id="card-number"
                placeholder="1234 5678 9012 3456"
                className="mt-1"
                maxLength={19}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input id="expiry" placeholder="MM/YY" className="mt-1" maxLength={5} />
              </div>
              <div>
                <Label htmlFor="cvc">CVC</Label>
                <Input id="cvc" placeholder="123" className="mt-1" maxLength={4} />
              </div>
            </div>

            <div>
              <Label htmlFor="cardholder">Cardholder Name</Label>
              <Input id="cardholder" placeholder="John Doe" className="mt-1" />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="set-default" defaultChecked />
              <label htmlFor="set-default" className="text-sm text-gray-700">
                Set as default payment method
              </label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentMethodModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowPaymentMethodModal(false);
                enqueueSnackbar("Payment method added successfully!", {
                  variant: "success",
                  anchorOrigin: { vertical: "top", horizontal: "right" },
                });
              }}
            >
              Add Payment Method
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Plan Modal */}
      <Dialog open={showCancelPlanModal} onOpenChange={setShowCancelPlanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-900">
              <AlertTriangle className="w-5 h-5" />
              Cancel Subscription
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your subscription? Your access will continue until the
              end of your billing period.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-900 font-medium mb-2">
                What happens when you cancel:
              </p>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Your subscription remains active until Apr 1, 2026</li>
                <li>• You'll lose access to all Professional features</li>
                <li>• Your data will be retained for 30 days</li>
                <li>• You can reactivate anytime before data deletion</li>
              </ul>
            </div>

            <div>
              <Label htmlFor="cancel-reason">Reason for canceling (optional)</Label>
              <Textarea
                id="cancel-reason"
                placeholder="Help us improve by sharing your feedback..."
                rows={3}
                className="mt-1"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelPlanModal(false)}>
              Keep Subscription
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={() => {
                setShowCancelPlanModal(false);
                enqueueSnackbar("Subscription cancelled. Access continues until Apr 1, 2026", {
                  variant: "info",
                  anchorOrigin: { vertical: "top", horizontal: "right" },
                });
              }}
            >
              Cancel Subscription
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Change Password Modal */}
      <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Create a strong password to keep your account secure
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <div className="relative mt-1">
                <Input
                  id="current-password"
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Eye className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="new-password">New Password</Label>
              <div className="relative mt-1">
                <Input
                  id="new-password"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Eye className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-900">
                <strong>Password requirements:</strong>
              </p>
              <ul className="text-xs text-blue-800 mt-1 space-y-1">
                <li>• At least 8 characters long</li>
                <li>• Contains uppercase and lowercase letters</li>
                <li>• Contains at least one number</li>
                <li>• Contains at least one special character</li>
              </ul>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPasswordModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleChangePassword}>Change Password</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 2FA Modal */}
      <Dialog open={show2FAModal} onOpenChange={setShow2FAModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enable Two-Factor Authentication</DialogTitle>
            <DialogDescription>
              Scan the QR code with your authenticator app
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex justify-center p-6 bg-gray-50 rounded-lg">
              <div className="w-48 h-48 bg-white border-4 border-gray-300 rounded-lg flex items-center justify-center">
                <p className="text-sm text-gray-500 text-center">QR Code Placeholder</p>
              </div>
            </div>

            <div>
              <Label htmlFor="2fa-code">Enter 6-digit code</Label>
              <Input
                id="2fa-code"
                placeholder="000000"
                maxLength={6}
                className="mt-1 text-center text-lg tracking-widest"
              />
            </div>

            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex gap-2">
                <Info className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-900">
                  Save your backup codes in a secure location. You'll need them if you lose access to
                  your authenticator app.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShow2FAModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleEnable2FA}>Enable 2FA</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Account Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-900">
              <AlertTriangle className="w-5 h-5" />
              Delete Account
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account and all
              associated data.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-900 font-medium mb-2">
                The following will be permanently deleted:
              </p>
              <ul className="text-sm text-red-800 space-y-1">
                <li>• All your posts and content</li>
                <li>• Campaign data and analytics</li>
                <li>• Team member access</li>
                <li>• Integration connections</li>
                <li>• Billing information</li>
              </ul>
            </div>

            <div>
              <Label htmlFor="delete-confirm">
                Type <strong>DELETE</strong> to confirm
              </Label>
              <Input id="delete-confirm" placeholder="DELETE" className="mt-1" />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">Delete Account</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* API Key Modal */}
      <Dialog open={showApiKeyModal} onOpenChange={setShowApiKeyModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create API Key</DialogTitle>
            <DialogDescription>
              Generate a new API key for programmatic access
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="api-key-name">API Key Name</Label>
              <Input
                id="api-key-name"
                placeholder="e.g., Production API Key"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Permissions</Label>
              <div className="mt-2 space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="read" defaultChecked />
                  <label htmlFor="read" className="text-sm text-gray-700">
                    Read access
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="write" defaultChecked />
                  <label htmlFor="write" className="text-sm text-gray-700">
                    Write access
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="delete" />
                  <label htmlFor="delete" className="text-sm text-gray-700">
                    Delete access
                  </label>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApiKeyModal(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowApiKeyModal(false)}>Create API Key</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
