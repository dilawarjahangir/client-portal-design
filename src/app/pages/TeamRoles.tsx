import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  Plus,
  Mail,
  MoreVertical,
  Shield,
  Crown,
  Edit,
  Users,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Trash2,
  UserPlus,
  Key,
  Lock,
  Unlock,
  Calendar,
  Clock,
  Search,
  Filter,
  Download,
  Settings,
  Eye,
  FileText,
  BarChart3,
  Check,
} from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";
import { useSnackbar } from "notistack";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Business Owner" | "Content Manager";
  status: "active" | "pending" | "suspended";
  joinedAt: string;
  lastActive: string;
  avatar?: string;
  isOwner?: boolean;
}

export function TeamRoles() {
  const { enqueueSnackbar } = useSnackbar();
  const [searchQuery, setSearchQuery] = useState("");
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  
  // Invite form
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteRole, setInviteRole] = useState<"Admin" | "Business Owner" | "Content Manager">("Content Manager");

  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@acme.com",
      role: "Admin",
      status: "active",
      joinedAt: "Jan 15, 2026",
      lastActive: "2 hours ago",
      isOwner: true,
    },
    {
      id: "2",
      name: "Sarah Chen",
      email: "sarah.chen@acme.com",
      role: "Content Manager",
      status: "active",
      joinedAt: "Jan 20, 2026",
      lastActive: "30 min ago",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike.johnson@acme.com",
      role: "Content Manager",
      status: "active",
      joinedAt: "Feb 1, 2026",
      lastActive: "1 hour ago",
    },
    {
      id: "4",
      name: "Emily Davis",
      email: "emily.davis@acme.com",
      role: "Admin",
      status: "active",
      joinedAt: "Feb 5, 2026",
      lastActive: "5 hours ago",
    },
    {
      id: "5",
      name: "Alex Kim",
      email: "alex.kim@acme.com",
      role: "Content Manager",
      status: "pending",
      joinedAt: "Feb 22, 2026",
      lastActive: "Never",
    },
  ]);

  // Find current user (assuming first Admin with isOwner)
  const currentUser = members.find(m => m.isOwner);
  const isCurrentUserOwner = currentUser?.role === "Business Owner" || (currentUser?.role === "Admin" && currentUser?.isOwner);
  const canAddContentManagers = isCurrentUserOwner;
  const canApprove = currentUser?.role === "Admin" || currentUser?.role === "Business Owner";

  const roleDefinitions = [
    {
      name: "Business Owner",
      icon: Crown,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      description: "Ultimate authority with full control over all aspects",
      members: members.filter((m) => m.role === "Business Owner").length,
      permissions: [
        "Full access to all features",
        "Can transfer ownership",
        "Can add/remove all roles",
        "Can approve posts and campaigns",
        "Manage billing and subscription",
        "Access all reports and analytics",
        "Configure integrations",
        "Manage team settings",
      ],
    },
    {
      name: "Admin",
      icon: Shield,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      description: "Same permissions as Business Owner (cannot transfer ownership)",
      members: members.filter((m) => m.role === "Admin").length,
      permissions: [
        "Full access to all features",
        "Can approve posts and campaigns",
        "Add/remove Content Managers",
        "Manage integrations",
        "Access all reports and analytics",
        "Configure team settings",
        "Manage billing",
      ],
    },
    {
      name: "Content Manager",
      icon: Edit,
      color: "text-green-600",
      bgColor: "bg-green-100",
      description: "Can manage all content-related activities",
      members: members.filter((m) => m.role === "Content Manager").length,
      permissions: [
        "Create and edit campaigns",
        "Manage content library",
        "Schedule posts",
        "Access brand kit",
        "View templates",
        "Manage calendar",
        "View basic analytics",
      ],
    },
  ];

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInviteMember = () => {
    if (!inviteEmail || !inviteName) {
      enqueueSnackbar("Please fill in all required fields", {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }

    // Check if only Business Owner can add Content Managers
    if (inviteRole === "Content Manager" && !canAddContentManagers) {
      enqueueSnackbar("Only Business Owner can add Content Managers", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }

    const newMember: TeamMember = {
      id: String(members.length + 1),
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      status: "pending",
      joinedAt: "Today",
      lastActive: "Never",
    };

    setMembers([...members, newMember]);
    enqueueSnackbar(`Invitation sent to ${inviteName}`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });

    setShowInviteModal(false);
    setInviteEmail("");
    setInviteName("");
    setInviteRole("Content Manager");
  };

  const handleChangeRole = (member: TeamMember, newRole: "Admin" | "Business Owner" | "Content Manager") => {
    // Check permissions
    if (newRole === "Content Manager" && !canAddContentManagers) {
      enqueueSnackbar("Only Business Owner can assign Content Manager role", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }

    setMembers(members.map(m => 
      m.id === member.id ? { ...m, role: newRole } : m
    ));

    enqueueSnackbar(`${member.name}'s role changed to ${newRole}`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleTransferOwnership = (newOwner: TeamMember) => {
    // Remove ownership from current owner
    const updatedMembers = members.map(m => {
      if (m.isOwner) {
        return { ...m, isOwner: false, role: "Admin" as const };
      }
      if (m.id === newOwner.id) {
        return { ...m, isOwner: true, role: "Business Owner" as const };
      }
      return m;
    });

    setMembers(updatedMembers);
    enqueueSnackbar(`Ownership transferred to ${newOwner.name}`, {
      variant: "success",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
    setShowTransferModal(false);
  };

  const handleRemoveMember = (member: TeamMember) => {
    if (member.isOwner) {
      enqueueSnackbar("Cannot remove the Business Owner", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }

    setMembers(members.filter(m => m.id !== member.id));
    enqueueSnackbar(`${member.name} removed from team`, {
      variant: "info",
      anchorOrigin: { vertical: "top", horizontal: "right" },
    });
  };

  const handleSuspendMember = (member: TeamMember) => {
    setMembers(members.map(m => 
      m.id === member.id ? { ...m, status: m.status === "suspended" ? "active" : "suspended" as const } : m
    ));

    enqueueSnackbar(
      `${member.name} ${member.status === "suspended" ? "reactivated" : "suspended"}`,
      {
        variant: "info",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      }
    );
  };

  const getRoleIcon = (role: string) => {
    const def = roleDefinitions.find(r => r.name === role);
    return def ? def.icon : Users;
  };

  const getRoleColor = (role: string) => {
    const def = roleDefinitions.find(r => r.name === role);
    return def ? def.color : "text-gray-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Team & Roles</h1>
          <p className="text-sm text-gray-600 mt-1">
            {members.filter((m) => m.status === "active").length} active members •{" "}
            {members.filter((m) => m.status === "pending").length} pending invitations
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowPermissionsModal(true)}>
            <Eye className="w-4 h-4 mr-2" />
            View Permissions
          </Button>
          <Button onClick={() => setShowInviteModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Invite Member
          </Button>
        </div>
      </div>

      {/* Role Hierarchy Info */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Role Hierarchy</h3>
            <div className="text-sm text-gray-700 space-y-1">
              <p>• <strong>Business Owner:</strong> Ultimate authority - can transfer ownership and manage all aspects</p>
              <p>• <strong>Admin:</strong> Same permissions as Business Owner, cannot transfer ownership</p>
              <p>• <strong>Content Manager:</strong> Can manage content - added only by Business Owner</p>
              <p className="mt-2 pt-2 border-t border-blue-200">
                <strong>Approvals:</strong> Both Admin and Business Owner can approve posts and campaigns
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Current User Info */}
      {currentUser && (
        <Card className="p-4 border-2 border-blue-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              {currentUser.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-900">{currentUser.name} (You)</p>
                {currentUser.isOwner && (
                  <Crown className="w-4 h-4 text-yellow-600" />
                )}
              </div>
              <p className="text-sm text-gray-600">{currentUser.role}</p>
            </div>
            {currentUser.isOwner && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowTransferModal(true)}
              >
                <Key className="w-4 h-4 mr-2" />
                Transfer Ownership
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search members..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Members */}
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Team Members</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                    Member
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                    Role
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                    Status
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                    Last Active
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMembers.map((member) => {
                  const RoleIcon = getRoleIcon(member.role);
                  return (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-white">
                              {member.name.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-gray-900">{member.name}</p>
                              {member.isOwner && (
                                <Crown className="w-4 h-4 text-yellow-600" />
                              )}
                            </div>
                            <p className="text-xs text-gray-600">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <RoleIcon className={`w-4 h-4 ${getRoleColor(member.role)}`} />
                          <span className="text-sm text-gray-700">{member.role}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          status={
                            member.status === "active"
                              ? "success"
                              : member.status === "pending"
                              ? "warning"
                              : "error"
                          }
                        >
                          {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                        </StatusBadge>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-700">{member.lastActive}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          {!member.isOwner && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setSelectedMember(member);
                                  setShowRoleModal(true);
                                }}
                                title="Change Role"
                              >
                                <Settings className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleSuspendMember(member)}
                                title={member.status === "suspended" ? "Reactivate" : "Suspend"}
                              >
                                {member.status === "suspended" ? (
                                  <Unlock className="w-4 h-4" />
                                ) : (
                                  <Lock className="w-4 h-4" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRemoveMember(member)}
                                title="Remove Member"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {member.isOwner && (
                            <span className="text-xs text-gray-500 px-2 py-1">Owner</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Roles Overview */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Roles Overview</h3>
          <div className="space-y-3">
            {roleDefinitions.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.name}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedRole(role.name);
                    setShowPermissionsModal(true);
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg ${role.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${role.color}`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{role.name}</h4>
                        <p className="text-xs text-gray-500">
                          {role.members} {role.members === 1 ? "member" : "members"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{role.description}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Invite Member Modal */}
      <Dialog open={showInviteModal} onOpenChange={setShowInviteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
            <DialogDescription>
              Send an invitation to join your team
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="invite-name">Full Name *</Label>
              <Input
                id="invite-name"
                placeholder="John Doe"
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="invite-email">Email Address *</Label>
              <Input
                id="invite-email"
                type="email"
                placeholder="john.doe@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="invite-role">Role *</Label>
              <select
                id="invite-role"
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as any)}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm mt-1"
              >
                <option value="Content Manager">Content Manager</option>
                {isCurrentUserOwner && (
                  <>
                    <option value="Admin">Admin</option>
                    <option value="Business Owner">Business Owner</option>
                  </>
                )}
              </select>
              {!isCurrentUserOwner && (
                <p className="text-xs text-gray-500 mt-1">
                  Only Business Owner can invite Admin or Business Owner roles
                </p>
              )}
            </div>

            {/* Role Info */}
            {inviteRole && (
              <Card className="p-3 bg-gray-50">
                <p className="text-xs font-medium text-gray-900 mb-1">
                  {inviteRole} Permissions:
                </p>
                <ul className="text-xs text-gray-600 space-y-1">
                  {roleDefinitions
                    .find((r) => r.name === inviteRole)
                    ?.permissions.slice(0, 4)
                    .map((perm, idx) => (
                      <li key={idx} className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-600" />
                        {perm}
                      </li>
                    ))}
                </ul>
              </Card>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInviteModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleInviteMember}>
              <Mail className="w-4 h-4 mr-2" />
              Send Invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Change Role Modal */}
      <Dialog open={showRoleModal} onOpenChange={setShowRoleModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Role</DialogTitle>
            <DialogDescription>
              Update {selectedMember?.name}'s role and permissions
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {roleDefinitions.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedMember?.role === role.name;
              const canAssign = role.name !== "Content Manager" || canAddContentManagers;

              return (
                <div
                  key={role.name}
                  onClick={() => {
                    if (canAssign && selectedMember) {
                      handleChangeRole(selectedMember, role.name as any);
                      setShowRoleModal(false);
                    }
                  }}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    isSelected
                      ? "border-blue-500 bg-blue-50"
                      : canAssign
                      ? "border-gray-200 hover:border-blue-300"
                      : "border-gray-200 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg ${role.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${role.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{role.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{role.description}</p>
                      {!canAssign && (
                        <p className="text-xs text-red-600 mt-2">
                          Only Business Owner can assign this role
                        </p>
                      )}
                    </div>
                    {isSelected && <CheckCircle className="w-5 h-5 text-blue-600" />}
                  </div>
                </div>
              );
            })}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRoleModal(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Transfer Ownership Modal */}
      <Dialog open={showTransferModal} onOpenChange={setShowTransferModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Transfer Ownership
            </DialogTitle>
            <DialogDescription>
              Transfer Business Owner role to another team member. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <Card className="p-4 bg-orange-50 border-orange-200">
            <p className="text-sm text-orange-900">
              <strong>Warning:</strong> After transferring ownership, you will become an Admin.
              The new owner will have ultimate authority over all aspects of the account.
            </p>
          </Card>

          <div className="space-y-2">
            <Label>Select New Owner:</Label>
            {members
              .filter((m) => m.id !== currentUser?.id && m.status === "active")
              .map((member) => (
                <div
                  key={member.id}
                  onClick={() => handleTransferOwnership(member)}
                  className="border-2 border-gray-200 rounded-lg p-3 hover:border-blue-500 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-white">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-600">
                        {member.email} • {member.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTransferModal(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Permissions Modal */}
      <Dialog open={showPermissionsModal} onOpenChange={setShowPermissionsModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Role Permissions</DialogTitle>
            <DialogDescription>
              Detailed permissions for each role
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {roleDefinitions
              .filter((role) => !selectedRole || role.name === selectedRole)
              .map((role) => {
                const Icon = role.icon;
                return (
                  <Card key={role.name} className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-lg ${role.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${role.color}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{role.name}</h3>
                        <p className="text-sm text-gray-600">{role.description}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-700">Permissions:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {role.permissions.map((permission, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>{permission}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                );
              })}
          </div>

          <DialogFooter>
            <Button onClick={() => setShowPermissionsModal(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
