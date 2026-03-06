import { useState } from "react";
import { Card } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Button } from "../components/ui/button";
import { Bell, Mail, Smartphone, Volume2, VolumeX, Save } from "lucide-react";
import { useSnackbar } from "notistack";

type NotificationSetting = {
  name: string;
  email: boolean;
  inApp: boolean;
};

type NotificationCategory = {
  category: string;
  icon: React.ReactNode;
  description: string;
  settings: NotificationSetting[];
};

export function Notifications() {
  const { enqueueSnackbar } = useSnackbar();
  const [hasChanges, setHasChanges] = useState(false);

  const [notificationSettings, setNotificationSettings] = useState<NotificationCategory[]>([
    {
      category: "Content",
      icon: <Bell className="w-5 h-5 text-blue-600" />,
      description: "Notifications about content creation and management",
      settings: [
        { name: "New content submitted for approval", email: true, inApp: true },
        { name: "Content approved", email: true, inApp: true },
        { name: "Content rejected", email: true, inApp: true },
        { name: "Content scheduled", email: false, inApp: true },
        { name: "Content published successfully", email: true, inApp: true },
        { name: "Content draft saved", email: false, inApp: false },
      ],
    },
    {
      category: "Publishing",
      icon: <Volume2 className="w-5 h-5 text-green-600" />,
      description: "Alerts about post publishing and scheduling",
      settings: [
        { name: "Post published successfully", email: true, inApp: true },
        { name: "Publishing failed", email: true, inApp: true },
        { name: "Scheduled post reminder (1 hour before)", email: false, inApp: true },
        { name: "Post rescheduled", email: false, inApp: true },
        { name: "Publishing queue status", email: false, inApp: false },
      ],
    },
    {
      category: "Team",
      icon: <Smartphone className="w-5 h-5 text-purple-600" />,
      description: "Team collaboration and activity updates",
      settings: [
        { name: "New team member invited", email: true, inApp: true },
        { name: "Team member joined", email: true, inApp: true },
        { name: "Mentioned in comment", email: true, inApp: true },
        { name: "Assigned to task", email: true, inApp: true },
        { name: "Task completed", email: false, inApp: true },
        { name: "Team member left", email: true, inApp: false },
      ],
    },
    {
      category: "Reports",
      icon: <Mail className="w-5 h-5 text-orange-600" />,
      description: "Analytics and performance reports",
      settings: [
        { name: "Weekly performance report", email: true, inApp: false },
        { name: "Monthly analytics summary", email: true, inApp: false },
        { name: "Campaign milestone reached", email: true, inApp: true },
        { name: "Goal achieved", email: true, inApp: true },
        { name: "Performance alert (threshold reached)", email: true, inApp: true },
      ],
    },
    {
      category: "Billing",
      icon: <Bell className="w-5 h-5 text-red-600" />,
      description: "Account billing and subscription updates",
      settings: [
        { name: "Payment successful", email: true, inApp: true },
        { name: "Payment failed", email: true, inApp: true },
        { name: "Approaching usage limit", email: true, inApp: true },
        { name: "Invoice available", email: true, inApp: false },
        { name: "Subscription renewal reminder", email: true, inApp: true },
        { name: "Plan upgraded/downgraded", email: true, inApp: true },
      ],
    },
    {
      category: "Security",
      icon: <Bell className="w-5 h-5 text-yellow-600" />,
      description: "Account security and login alerts",
      settings: [
        { name: "New login from unrecognized device", email: true, inApp: true },
        { name: "Password changed", email: true, inApp: true },
        { name: "Two-factor authentication enabled", email: true, inApp: true },
        { name: "API key created/revoked", email: true, inApp: true },
        { name: "Suspicious activity detected", email: true, inApp: true },
      ],
    },
  ]);

  const [masterSettings, setMasterSettings] = useState({
    emailEnabled: true,
    inAppEnabled: true,
    pushEnabled: true,
  });

  const handleToggle = (categoryIdx: number, settingIdx: number, type: "email" | "inApp") => {
    setNotificationSettings((prev) => {
      const updated = [...prev];
      updated[categoryIdx].settings[settingIdx][type] =
        !updated[categoryIdx].settings[settingIdx][type];
      return updated;
    });
    setHasChanges(true);

    // Show notification based on the toggle
    const setting = notificationSettings[categoryIdx].settings[settingIdx];
    const newValue = !setting[type];
    const typeLabel = type === "email" ? "Email" : "In-App";

    enqueueSnackbar(
      `${typeLabel} notifications ${newValue ? "enabled" : "disabled"} for "${setting.name}"`,
      {
        variant: newValue ? "success" : "info",
        anchorOrigin: { vertical: "top", horizontal: "right" },
        autoHideDuration: 2000,
      }
    );
  };

  const handleMasterToggle = (type: "email" | "inApp" | "push") => {
    const newValue = !masterSettings[`${type}Enabled` as keyof typeof masterSettings];
    setMasterSettings((prev) => ({
      ...prev,
      [`${type}Enabled`]: newValue,
    }));

    const typeLabel = type === "email" ? "Email" : type === "inApp" ? "In-App" : "Push";
    enqueueSnackbar(
      `All ${typeLabel} notifications ${newValue ? "enabled" : "disabled"}`,
      {
        variant: newValue ? "success" : "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      }
    );
  };

  const handleSaveSettings = () => {
    enqueueSnackbar("Notification preferences saved successfully!", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setHasChanges(false);
  };

  const handleEnableAll = () => {
    setNotificationSettings((prev) =>
      prev.map((category) => ({
        ...category,
        settings: category.settings.map((setting) => ({
          ...setting,
          email: true,
          inApp: true,
        })),
      }))
    );
    setHasChanges(true);
    enqueueSnackbar("All notifications enabled", {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleDisableAll = () => {
    setNotificationSettings((prev) =>
      prev.map((category) => ({
        ...category,
        settings: category.settings.map((setting) => ({
          ...setting,
          email: false,
          inApp: false,
        })),
      }))
    );
    setHasChanges(true);
    enqueueSnackbar("All notifications disabled", {
      variant: "warning",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const getTotalEnabled = () => {
    let emailCount = 0;
    let inAppCount = 0;
    notificationSettings.forEach((category) => {
      category.settings.forEach((setting) => {
        if (setting.email) emailCount++;
        if (setting.inApp) inAppCount++;
      });
    });
    return { emailCount, inAppCount };
  };

  const { emailCount, inAppCount } = getTotalEnabled();
  const totalSettings = notificationSettings.reduce(
    (acc, cat) => acc + cat.settings.length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Notification Preferences</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage how you receive notifications for different events
          </p>
        </div>
        {hasChanges && (
          <Button onClick={handleSaveSettings}>
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        )}
      </div>

      {/* Master Controls */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Master Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-3">
              <Mail className="w-8 h-8 text-blue-600" />
              <div>
                <p className="font-semibold text-gray-900">Email Notifications</p>
                <p className="text-xs text-gray-600">{emailCount} active</p>
              </div>
            </div>
            <Switch
              checked={masterSettings.emailEnabled}
              onCheckedChange={() => handleMasterToggle("email")}
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center gap-3">
              <Bell className="w-8 h-8 text-purple-600" />
              <div>
                <p className="font-semibold text-gray-900">In-App Notifications</p>
                <p className="text-xs text-gray-600">{inAppCount} active</p>
              </div>
            </div>
            <Switch
              checked={masterSettings.inAppEnabled}
              onCheckedChange={() => handleMasterToggle("inApp")}
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-3">
              <Smartphone className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-semibold text-gray-900">Push Notifications</p>
                <p className="text-xs text-gray-600">Mobile & Desktop</p>
              </div>
            </div>
            <Switch
              checked={masterSettings.pushEnabled}
              onCheckedChange={() => handleMasterToggle("push")}
            />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <Button variant="outline" size="sm" onClick={handleEnableAll}>
            <Volume2 className="w-4 h-4 mr-2" />
            Enable All
          </Button>
          <Button variant="outline" size="sm" onClick={handleDisableAll}>
            <VolumeX className="w-4 h-4 mr-2" />
            Disable All
          </Button>
        </div>
      </Card>

      {/* Summary Stats */}
      <Card className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">{totalSettings}</p>
            <p className="text-sm text-gray-600 mt-1">Total Settings</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">{emailCount}</p>
            <p className="text-sm text-gray-600 mt-1">Email Enabled</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">{inAppCount}</p>
            <p className="text-sm text-gray-600 mt-1">In-App Enabled</p>
          </div>
        </div>
      </Card>

      {/* Notification Settings by Category */}
      {notificationSettings.map((section, categoryIdx) => (
        <Card key={categoryIdx} className="p-6">
          <div className="flex items-center gap-3 mb-2">
            {section.icon}
            <h3 className="text-lg font-semibold text-gray-900">{section.category}</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">{section.description}</p>
          <div className="space-y-4">
            {section.settings.map((setting, settingIdx) => (
              <div
                key={settingIdx}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-3 border-b border-gray-100 last:border-0"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{setting.name}</p>
                  <div className="flex items-center gap-4 mt-2 sm:hidden">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-600 min-w-[50px]">Email</span>
                      <Switch
                        checked={setting.email}
                        onCheckedChange={() => handleToggle(categoryIdx, settingIdx, "email")}
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-600 min-w-[50px]">In-App</span>
                      <Switch
                        checked={setting.inApp}
                        onCheckedChange={() => handleToggle(categoryIdx, settingIdx, "inApp")}
                      />
                    </div>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-6">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 min-w-[60px]">Email</span>
                    <Switch
                      checked={setting.email}
                      onCheckedChange={() => handleToggle(categoryIdx, settingIdx, "email")}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 min-w-[60px]">In-App</span>
                    <Switch
                      checked={setting.inApp}
                      onCheckedChange={() => handleToggle(categoryIdx, settingIdx, "inApp")}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}

      {/* Save Button at Bottom */}
      {hasChanges && (
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => {
              window.location.reload();
            }}
          >
            Cancel
          </Button>
          <Button onClick={handleSaveSettings}>
            <Save className="w-4 h-4 mr-2" />
            Save All Changes
          </Button>
        </div>
      )}
    </div>
  );
}
