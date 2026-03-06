import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plus, TrendingUp, DollarSign, Target, Users } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { Progress } from "../components/ui/progress";

export function Campaigns() {
  const campaigns = [
    {
      id: 1,
      name: "Spring Sale 2026",
      objective: "Drive conversions",
      status: "active" as const,
      budget: 5000,
      spent: 3200,
      startDate: "Feb 1, 2026",
      endDate: "Mar 31, 2026",
      kpis: { reach: "450K", conversions: "2.4K", roi: "340%" },
    },
    {
      id: 2,
      name: "Brand Awareness Q1",
      objective: "Increase brand awareness",
      status: "active" as const,
      budget: 8000,
      spent: 2100,
      startDate: "Jan 1, 2026",
      endDate: "Mar 31, 2026",
      kpis: { reach: "1.2M", conversions: "N/A", roi: "N/A" },
    },
    {
      id: 3,
      name: "Product Launch - Smart Hub Pro",
      objective: "Generate leads",
      status: "scheduled" as const,
      budget: 12000,
      spent: 0,
      startDate: "Mar 15, 2026",
      endDate: "Apr 30, 2026",
      kpis: { reach: "N/A", conversions: "N/A", roi: "N/A" },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your marketing campaigns</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {campaigns.map((campaign) => (
          <Card key={campaign.id} className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{campaign.name}</h3>
                  <StatusBadge status={campaign.status}>
                    {campaign.status === "active" ? "Active" : "Scheduled"}
                  </StatusBadge>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  <Target className="w-4 h-4 inline mr-1" />
                  Objective: {campaign.objective}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span>{campaign.startDate} - {campaign.endDate}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">View Details</Button>
                <Button variant="outline" size="sm">Edit</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-4 h-4 text-gray-600" />
                  <p className="text-xs font-medium text-gray-600">Budget</p>
                </div>
                <p className="text-xl font-semibold text-gray-900">${campaign.budget.toLocaleString()}</p>
                <p className="text-xs text-gray-600 mt-1">${campaign.spent.toLocaleString()} spent</p>
                <Progress value={(campaign.spent / campaign.budget) * 100} className="h-1.5 mt-2" />
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-gray-600" />
                  <p className="text-xs font-medium text-gray-600">Reach</p>
                </div>
                <p className="text-xl font-semibold text-gray-900">{campaign.kpis.reach}</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="w-4 h-4 text-gray-600" />
                  <p className="text-xs font-medium text-gray-600">Conversions</p>
                </div>
                <p className="text-xl font-semibold text-gray-900">{campaign.kpis.conversions}</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-gray-600" />
                  <p className="text-xs font-medium text-gray-600">ROI</p>
                </div>
                <p className="text-xl font-semibold text-green-600">{campaign.kpis.roi}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
