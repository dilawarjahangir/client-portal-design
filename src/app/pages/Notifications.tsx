import { Card } from "../components/ui/card";
import { Switch } from "../components/ui/switch";

export function Notifications() {
  const notificationSettings = [
    {
      category: "Content",
      settings: [
        { name: "New content submitted for approval", email: true, inApp: true },
        { name: "Content approved", email: true, inApp: true },
        { name: "Content rejected", email: true, inApp: true },
        { name: "Content scheduled", email: false, inApp: true },
      ],
    },
    {
      category: "Publishing",
      settings: [
        { name: "Post published successfully", email: true, inApp: true },
        { name: "Publishing failed", email: true, inApp: true },
        { name: "Scheduled post reminder (1 hour before)", email: false, inApp: true },
      ],
    },
    {
      category: "Team",
      settings: [
        { name: "New team member invited", email: true, inApp: true },
        { name: "Team member joined", email: true, inApp: true },
        { name: "Mentioned in comment", email: true, inApp: true },
        { name: "Assigned to task", email: true, inApp: true },
      ],
    },
    {
      category: "Reports",
      settings: [
        { name: "Weekly performance report", email: true, inApp: false },
        { name: "Monthly analytics summary", email: true, inApp: false },
        { name: "Campaign milestone reached", email: true, inApp: true },
      ],
    },
    {
      category: "Billing",
      settings: [
        { name: "Payment successful", email: true, inApp: true },
        { name: "Payment failed", email: true, inApp: true },
        { name: "Approaching usage limit", email: true, inApp: true },
        { name: "Invoice available", email: true, inApp: false },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Notification Preferences</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage how you receive notifications for different events
        </p>
      </div>

      {notificationSettings.map((section, idx) => (
        <Card key={idx} className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{section.category}</h3>
          <div className="space-y-4">
            {section.settings.map((setting, settingIdx) => (
              <div
                key={settingIdx}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-3 border-b border-gray-100 last:border-0"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{setting.name}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 min-w-[60px]">Email</span>
                    <Switch checked={setting.email} />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 min-w-[60px]">In-App</span>
                    <Switch checked={setting.inApp} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
