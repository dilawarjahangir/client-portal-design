import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Check, Download, CreditCard, AlertCircle } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";

export function Billing() {
  const currentPlan = {
    name: "Professional",
    price: 299,
    period: "month",
    features: [
      "Up to 10 team members",
      "Unlimited content creation",
      "Advanced analytics",
      "Priority support",
      "Custom brand kits",
      "API access",
    ],
  };

  const usage = {
    posts: { current: 142, limit: 500, percentage: 28.4 },
    storage: { current: 23.5, limit: 100, percentage: 23.5, unit: "GB" },
    teamMembers: { current: 7, limit: 10, percentage: 70 },
  };

  const invoices = [
    {
      id: "INV-2026-002",
      date: "Feb 1, 2026",
      amount: "$299.00",
      status: "paid" as const,
      downloadUrl: "#",
    },
    {
      id: "INV-2026-001",
      date: "Jan 1, 2026",
      amount: "$299.00",
      status: "paid" as const,
      downloadUrl: "#",
    },
    {
      id: "INV-2025-012",
      date: "Dec 1, 2025",
      amount: "$299.00",
      status: "paid" as const,
      downloadUrl: "#",
    },
    {
      id: "INV-2025-011",
      date: "Nov 1, 2025",
      amount: "$299.00",
      status: "paid" as const,
      downloadUrl: "#",
    },
  ];

  const paymentMethod = {
    type: "Visa",
    last4: "4242",
    expiry: "12/2027",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Billing & Subscription</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your plan, usage, and payment methods</p>
        </div>
      </div>

      {/* Current Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-semibold text-gray-900">{currentPlan.name} Plan</h2>
                <StatusBadge status="active">Active</StatusBadge>
              </div>
              <p className="text-sm text-gray-600">
                Your subscription renews on March 1, 2026
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-semibold text-gray-900">
                ${currentPlan.price}
              </p>
              <p className="text-sm text-gray-600">per {currentPlan.period}</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {currentPlan.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="outline">Change Plan</Button>
            <Button variant="outline">Cancel Subscription</Button>
          </div>
        </Card>

        {/* Payment Method */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
          <div className="border border-gray-200 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <CreditCard className="w-8 h-8 text-gray-600" />
              <div>
                <p className="font-medium text-gray-900">
                  {paymentMethod.type} •••• {paymentMethod.last4}
                </p>
                <p className="text-sm text-gray-600">Expires {paymentMethod.expiry}</p>
              </div>
            </div>
            <StatusBadge status="success">Default</StatusBadge>
          </div>
          <div className="space-y-2">
            <Button variant="outline" className="w-full">
              Update Payment Method
            </Button>
            <Button variant="outline" className="w-full">
              Add Payment Method
            </Button>
          </div>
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
                {usage.posts.current} / {usage.posts.limit}
              </span>
            </div>
            <Progress value={usage.posts.percentage} className="h-2 mb-2" />
            <p className="text-xs text-gray-600">
              {usage.posts.limit - usage.posts.current} remaining
            </p>
          </div>

          {/* Storage Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Storage Used</span>
              <span className="text-sm font-semibold text-gray-900">
                {usage.storage.current} / {usage.storage.limit} {usage.storage.unit}
              </span>
            </div>
            <Progress value={usage.storage.percentage} className="h-2 mb-2" />
            <p className="text-xs text-gray-600">
              {usage.storage.limit - usage.storage.current} {usage.storage.unit} remaining
            </p>
          </div>

          {/* Team Members Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Team Members</span>
              <span className="text-sm font-semibold text-gray-900">
                {usage.teamMembers.current} / {usage.teamMembers.limit}
              </span>
            </div>
            <Progress value={usage.teamMembers.percentage} className="h-2 mb-2" />
            <p className="text-xs text-gray-600">
              {usage.teamMembers.limit - usage.teamMembers.current} seats available
            </p>
          </div>
        </div>

        {usage.teamMembers.percentage >= 70 && (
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
            <Button size="sm" variant="outline">Upgrade</Button>
          </div>
        )}
      </Card>

      {/* Invoice History */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Invoice History</h3>
            <p className="text-sm text-gray-600">Download your past invoices</p>
          </div>
          <Button variant="outline">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                  Invoice ID
                </th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                  Date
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
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-gray-900">{invoice.id}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700">{invoice.date}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-gray-900">{invoice.amount}</span>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={invoice.status}>
                      {invoice.status === "paid" ? "Paid" : "Pending"}
                    </StatusBadge>
                  </td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
