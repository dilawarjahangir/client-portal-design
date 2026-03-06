import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plus, Mail, MoreVertical } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";

export function TeamRoles() {
  const members = [
    {
      name: "John Doe",
      email: "john.doe@acme.com",
      role: "Admin",
      status: "active" as const,
      joinedAt: "Jan 15, 2026",
      lastActive: "2 hours ago",
    },
    {
      name: "Sarah Chen",
      email: "sarah.chen@acme.com",
      role: "Content Manager",
      status: "active" as const,
      joinedAt: "Jan 20, 2026",
      lastActive: "30 min ago",
    },
    {
      name: "Mike Johnson",
      email: "mike.johnson@acme.com",
      role: "Designer",
      status: "active" as const,
      joinedAt: "Feb 1, 2026",
      lastActive: "1 hour ago",
    },
    {
      name: "Emily Davis",
      email: "emily.davis@acme.com",
      role: "Content Creator",
      status: "active" as const,
      joinedAt: "Feb 5, 2026",
      lastActive: "5 hours ago",
    },
    {
      name: "Alex Kim",
      email: "alex.kim@acme.com",
      role: "Analyst",
      status: "active" as const,
      joinedAt: "Feb 10, 2026",
      lastActive: "1 day ago",
    },
    {
      name: "Jessica Martinez",
      email: "jessica@external.com",
      role: "Guest",
      status: "pending" as const,
      joinedAt: "Feb 22, 2026",
      lastActive: "Never",
    },
  ];

  const roles = [
    { name: "Admin", permissions: "Full access to all features", members: 1 },
    { name: "Content Manager", permissions: "Manage content and approvals", members: 1 },
    { name: "Designer", permissions: "Create and edit visual assets", members: 1 },
    { name: "Content Creator", permissions: "Create and submit content", members: 1 },
    { name: "Analyst", permissions: "View reports and analytics", members: 1 },
    { name: "Guest", permissions: "Limited view access", members: 1 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Team & Roles</h1>
          <p className="text-sm text-gray-600 mt-1">
            {members.filter((m) => m.status === "active").length} active members
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Member</th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Role</th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Last Active</th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {member.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{member.name}</p>
                          <p className="text-xs text-gray-600">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-700">{member.role}</span>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={member.status}>
                        {member.status === "active" ? "Active" : "Pending"}
                      </StatusBadge>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-700">{member.lastActive}</span>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Roles</h3>
          <div className="space-y-3">
            {roles.map((role, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{role.name}</h4>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {role.members} {role.members === 1 ? "member" : "members"}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{role.permissions}</p>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            Manage Roles
          </Button>
        </Card>
      </div>
    </div>
  );
}
