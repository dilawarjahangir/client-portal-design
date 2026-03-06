import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import {
  Check,
  Download,
  CreditCard,
  AlertCircle,
  ArrowUpRight,
  Star,
  X,
  Info,
  Plus,
  Edit,
  Trash2,
  Eye,
  Receipt,
  TrendingUp,
  Calendar,
  DollarSign,
  Users,
  Zap,
  Shield,
  ChevronRight,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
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
import { Checkbox } from "../components/ui/checkbox";
import { Textarea } from "../components/ui/textarea";
import { useSnackbar } from "notistack";

// Pricing plans
const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    description: "Perfect for individuals and small teams getting started",
    features: [
      "5 social accounts",
      "100 posts per month",
      "3 team members",
      "Basic analytics",
      "Email support",
      "Content calendar",
      "2GB storage",
    ],
    notIncluded: [
      "Advanced analytics",
      "Campaign management",
      "Priority support",
      "API access",
      "Custom integrations",
    ],
    limits: {
      posts: 100,
      storage: 2,
      teamMembers: 3,
      accounts: 5,
    },
  },
  {
    id: "professional",
    name: "Professional",
    price: 99,
    description: "For growing businesses that need advanced features",
    features: [
      "20 social accounts",
      "500 posts per month",
      "10 team members",
      "Advanced analytics",
      "Campaign management",
      "Priority email support",
      "Content approval workflow",
      "Brand kit",
      "Templates library",
      "20GB storage",
      "API access",
    ],
    popular: true,
    notIncluded: ["Dedicated support", "Custom integrations", "White-label"],
    limits: {
      posts: 500,
      storage: 20,
      teamMembers: 10,
      accounts: 20,
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 299,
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
      "Unlimited storage",
      "Priority phone support",
    ],
    limits: {
      posts: Infinity,
      storage: Infinity,
      teamMembers: Infinity,
      accounts: Infinity,
    },
  },
];

// All invoices
const allInvoices = [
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
  {
    id: "INV-2025-011",
    date: "Nov 1, 2025",
    description: "Starter Plan - Monthly",
    amount: 29.0,
    status: "paid" as const,
    period: "Nov 1 - Nov 30, 2025",
    paymentMethod: "Visa ending in 4242",
    items: [{ description: "Starter Plan (1 month)", quantity: 1, price: 29.0 }],
  },
  {
    id: "INV-2025-010",
    date: "Oct 1, 2025",
    description: "Starter Plan - Monthly",
    amount: 29.0,
    status: "paid" as const,
    period: "Oct 1 - Oct 31, 2025",
    paymentMethod: "Visa ending in 4242",
    items: [{ description: "Starter Plan (1 month)", quantity: 1, price: 29.0 }],
  },
];

export function Billing() {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedPlan, setSelectedPlan] = useState<string>("professional");
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showAllInvoicesModal, setShowAllInvoicesModal] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [showCancelPlanModal, setShowCancelPlanModal] = useState(false);
  const [showUpdatePaymentModal, setShowUpdatePaymentModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const currentPlan = pricingPlans.find((p) => p.id === selectedPlan) || pricingPlans[1];

  const usage = {
    posts: {
      current: 142,
      limit: currentPlan.limits.posts,
      percentage: (142 / currentPlan.limits.posts) * 100,
    },
    storage: {
      current: 23.5,
      limit: currentPlan.limits.storage,
      percentage: (23.5 / currentPlan.limits.storage) * 100,
      unit: "GB",
    },
    teamMembers: {
      current: 7,
      limit: currentPlan.limits.teamMembers,
      percentage: (7 / currentPlan.limits.teamMembers) * 100,
    },
  };

  const paymentMethods = [
    {
      id: 1,
      type: "Visa",
      last4: "4242",
      expiry: "12/2027",
      isDefault: true,
    },
    {
      id: 2,
      type: "Mastercard",
      last4: "8888",
      expiry: "06/2026",
      isDefault: false,
    },
  ];

  const handleUpgradePlan = (planId: string) => {
    setSelectedPlan(planId);
    setShowUpgradeModal(false);
    enqueueSnackbar(
      `Successfully upgraded to ${pricingPlans.find((p) => p.id === planId)?.name} plan!`,
      {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      }
    );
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

  const handleCancelSubscription = () => {
    setShowCancelPlanModal(false);
    enqueueSnackbar("Subscription cancelled. Access continues until Apr 1, 2026", {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleAddPaymentMethod = () => {
    setShowPaymentMethodModal(false);
    enqueueSnackbar("Payment method added successfully!", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleUpdatePaymentMethod = () => {
    setShowUpdatePaymentModal(false);
    enqueueSnackbar("Payment method updated successfully!", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Billing & Subscription</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage your plan, usage, and payment methods
          </p>
        </div>
        <Button onClick={() => setShowUpgradeModal(true)}>
          <ArrowUpRight className="w-4 h-4 mr-2" />
          Upgrade Plan
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Current Plan</p>
              <p className="text-lg font-semibold text-gray-900">{currentPlan.name}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Next Billing</p>
              <p className="text-lg font-semibold text-gray-900">Apr 1, 2026</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Monthly Cost</p>
              <p className="text-lg font-semibold text-gray-900">${currentPlan.price}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Team Members</p>
              <p className="text-lg font-semibold text-gray-900">
                {usage.teamMembers.current} / {usage.teamMembers.limit}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Current Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-semibold text-gray-900">{currentPlan.name} Plan</h2>
                <StatusBadge status="success">Active</StatusBadge>
              </div>
              <p className="text-sm text-gray-600">Your subscription renews on April 1, 2026</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-semibold text-gray-900">${currentPlan.price}</p>
              <p className="text-sm text-gray-600">per month</p>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200 mb-6">
            <p className="text-sm font-semibold text-gray-900 mb-3">Plan Features:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {currentPlan.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setShowUpgradeModal(true)}>
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Change Plan
            </Button>
            <Button variant="outline" onClick={() => setShowCancelPlanModal(true)}>
              Cancel Subscription
            </Button>
            <Button variant="outline">
              <Receipt className="w-4 h-4 mr-2" />
              Billing Portal
            </Button>
          </div>
        </Card>

        {/* Payment Method */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
          <div className="space-y-3 mb-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {method.type} •••• {method.last4}
                      </p>
                      <p className="text-sm text-gray-600">Expires {method.expiry}</p>
                    </div>
                  </div>
                  {method.isDefault && <StatusBadge status="success">Default</StatusBadge>}
                </div>
                <div className="flex gap-2 mt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowUpdatePaymentModal(true)}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  {!method.isDefault && (
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-3 h-3 mr-1" />
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setShowPaymentMethodModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
        </Card>
      </div>

      {/* Usage Meters */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Usage This Month</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Posts Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Posts Published</span>
              <span className="text-sm font-semibold text-gray-900">
                {usage.posts.current} /{" "}
                {usage.posts.limit === Infinity ? "∞" : usage.posts.limit}
              </span>
            </div>
            <Progress
              value={usage.posts.limit === Infinity ? 0 : usage.posts.percentage}
              className="h-2 mb-2"
            />
            <p className="text-xs text-gray-600">
              {usage.posts.limit === Infinity
                ? "Unlimited"
                : `${usage.posts.limit - usage.posts.current} remaining`}
            </p>
          </div>

          {/* Storage Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Storage Used</span>
              <span className="text-sm font-semibold text-gray-900">
                {usage.storage.current} /{" "}
                {usage.storage.limit === Infinity ? "∞" : `${usage.storage.limit} GB`}
              </span>
            </div>
            <Progress
              value={usage.storage.limit === Infinity ? 0 : usage.storage.percentage}
              className="h-2 mb-2"
            />
            <p className="text-xs text-gray-600">
              {usage.storage.limit === Infinity
                ? "Unlimited"
                : `${(usage.storage.limit - usage.storage.current).toFixed(1)} GB remaining`}
            </p>
          </div>

          {/* Team Members Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Team Members</span>
              <span className="text-sm font-semibold text-gray-900">
                {usage.teamMembers.current} /{" "}
                {usage.teamMembers.limit === Infinity ? "∞" : usage.teamMembers.limit}
              </span>
            </div>
            <Progress
              value={usage.teamMembers.limit === Infinity ? 0 : usage.teamMembers.percentage}
              className="h-2 mb-2"
            />
            <p className="text-xs text-gray-600">
              {usage.teamMembers.limit === Infinity
                ? "Unlimited"
                : `${usage.teamMembers.limit - usage.teamMembers.current} seats available`}
            </p>
          </div>
        </div>

        {usage.teamMembers.percentage >= 70 && usage.teamMembers.limit !== Infinity && (
          <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg mt-6">
            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-900">
                You're approaching your team member limit
              </p>
              <p className="text-sm text-orange-700 mt-1">
                Consider upgrading your plan to add more team members.
              </p>
            </div>
            <Button size="sm" onClick={() => setShowUpgradeModal(true)}>
              Upgrade
            </Button>
          </div>
        )}
      </Card>

      {/* Invoice History */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Recent Invoices</h3>
            <p className="text-sm text-gray-600">Your latest billing history</p>
          </div>
          <Button variant="outline" onClick={() => setShowAllInvoicesModal(true)}>
            View All Invoices
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                  Invoice ID
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Date</th>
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
            <tbody>
              {allInvoices.slice(0, 4).map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleViewInvoice(invoice)}
                      className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                    >
                      {invoice.id}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700">{invoice.date}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700">{invoice.description}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-gray-900">
                      ${invoice.amount.toFixed(2)}
                    </span>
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

      {/* Billing Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label className="text-xs font-semibold text-gray-600 uppercase mb-2">
              Company Name
            </Label>
            <p className="text-sm text-gray-900">Acme Marketing Co.</p>
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-600 uppercase mb-2">
              Billing Email
            </Label>
            <p className="text-sm text-gray-900">billing@acme.com</p>
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-600 uppercase mb-2">
              Billing Address
            </Label>
            <p className="text-sm text-gray-900">
              123 Market St
              <br />
              San Francisco, CA 94103
              <br />
              United States
            </p>
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-600 uppercase mb-2">Tax ID</Label>
            <p className="text-sm text-gray-900">XX-XXXXXXX</p>
          </div>
        </div>
        <Button variant="outline" className="mt-4">
          <Edit className="w-4 h-4 mr-2" />
          Update Billing Information
        </Button>
      </Card>

      {/* Upgrade Plan Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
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
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  billingPeriod === "monthly"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  billingPeriod === "yearly"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Yearly{" "}
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full ml-1">
                  Save 20%
                </span>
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
                    className={`relative border-2 rounded-xl p-6 transition-all hover:shadow-xl ${
                      plan.popular
                        ? "border-blue-600 shadow-lg scale-105"
                        : isCurrentPlan
                        ? "border-green-600"
                        : "border-gray-200"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                          <Star className="w-3 h-3 fill-current" />
                          MOST POPULAR
                        </span>
                      </div>
                    )}
                    {isCurrentPlan && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                          <Check className="w-3 h-3" />
                          CURRENT PLAN
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-6 mt-2">
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                      <div className="mb-3">
                        <span className="text-4xl font-bold text-gray-900">
                          ${billingPeriod === "yearly" ? Math.floor(plan.price * 0.8) : plan.price}
                        </span>
                        <span className="text-gray-600">/month</span>
                      </div>
                      {billingPeriod === "yearly" && (
                        <p className="text-sm text-gray-600 mb-2">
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
                        <li key={`not-${index}`} className="flex items-start gap-2 opacity-40">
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
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium mb-1">Need help choosing?</p>
                  <p>
                    Contact our sales team for a personalized demo and custom pricing options for
                    large teams. We offer volume discounts and custom contracts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* All Invoices Modal */}
      <Dialog open={showAllInvoicesModal} onOpenChange={setShowAllInvoicesModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>All Invoices</DialogTitle>
            <DialogDescription>Complete billing history</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">{allInvoices.length} total invoices</p>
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
                  {allInvoices.map((invoice) => (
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
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewInvoice(invoice)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadInvoice(invoice.id)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAllInvoicesModal(false)}>
              Close
            </Button>
          </DialogFooter>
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
                  <p className="text-sm text-gray-600 mt-1">Issued on {selectedInvoice.date}</p>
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
                  <p className="text-sm text-gray-600">billing@acme.com</p>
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
                        <td className="py-3 text-sm text-gray-900 text-right">{item.quantity}</td>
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
            <Button onClick={handleAddPaymentMethod}>Add Payment Method</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Payment Method Modal */}
      <Dialog open={showUpdatePaymentModal} onOpenChange={setShowUpdatePaymentModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Payment Method</DialogTitle>
            <DialogDescription>Update your card expiry date or billing address</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="update-expiry">Expiry Date</Label>
              <Input
                id="update-expiry"
                placeholder="MM/YY"
                defaultValue="12/27"
                className="mt-1"
                maxLength={5}
              />
            </div>

            <div>
              <Label htmlFor="billing-address">Billing Address</Label>
              <Textarea
                id="billing-address"
                rows={3}
                defaultValue="123 Market St, San Francisco, CA 94103"
                className="mt-1"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpdatePaymentModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdatePaymentMethod}>Update Payment Method</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Subscription Modal */}
      <Dialog open={showCancelPlanModal} onOpenChange={setShowCancelPlanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-900">
              <AlertCircle className="w-5 h-5" />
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
                <li>• You'll lose access to all {currentPlan.name} features</li>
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
            <Button className="bg-red-600 hover:bg-red-700" onClick={handleCancelSubscription}>
              Cancel Subscription
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
