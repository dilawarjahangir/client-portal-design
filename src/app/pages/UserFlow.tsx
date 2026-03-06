import { Card } from "../components/ui/card";
import { ArrowRight, FileEdit, CheckCircle, Calendar, Send, BarChart3 } from "lucide-react";

export function UserFlow() {
  const flowSteps = [
    {
      title: "1. Create Content",
      icon: FileEdit,
      description: "Content creators draft posts, upload assets, and apply templates",
      actions: [
        "Navigate to Content Library or Templates",
        "Create new content or use template",
        "Add copy, images, and branding",
        "Add platform tags and metadata",
        "Submit for approval",
      ],
      pages: ["Content Library", "Templates", "Brand Kit"],
    },
    {
      title: "2. Approve",
      icon: CheckCircle,
      description: "Managers review and approve content before scheduling",
      actions: [
        "Navigate to Approvals queue",
        "Review pending content with preview",
        "Add comments or request changes",
        "Approve or reject content",
        "Content moves to scheduling",
      ],
      pages: ["Approvals"],
    },
    {
      title: "3. Schedule",
      icon: Calendar,
      description: "Schedule approved content across platforms and dates",
      actions: [
        "Navigate to Calendar",
        "Select date and time slot",
        "Assign to platform(s)",
        "Set publishing parameters",
        "Confirm schedule",
      ],
      pages: ["Calendar"],
    },
    {
      title: "4. Publish",
      icon: Send,
      description: "System automatically publishes content to platforms",
      actions: [
        "Automated publish at scheduled time",
        "Platform API integration executes",
        "Monitor in Publish Runs",
        "Handle errors or retries",
        "Confirm successful publication",
      ],
      pages: ["Publish Runs", "Integrations"],
    },
    {
      title: "5. Report",
      icon: BarChart3,
      description: "Analyze performance metrics and engagement data",
      actions: [
        "Navigate to Reports",
        "View KPIs and trends",
        "Analyze top-performing content",
        "Export data for stakeholders",
        "Inform future content strategy",
      ],
      pages: ["Reports", "Campaigns"],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">User Flow: Create → Publish → Report</h1>
        <p className="text-sm text-gray-600 mt-1">
          End-to-end workflow for content creation and distribution
        </p>
      </div>

      {/* Flow Overview */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between overflow-x-auto pb-2">
          {flowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="flex items-center">
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-2">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900 text-center">
                    {step.title.split(". ")[1]}
                  </p>
                </div>
                {idx < flowSteps.length - 1 && (
                  <ArrowRight className="w-8 h-8 text-gray-400 mx-4" />
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Detailed Steps */}
      <div className="space-y-6">
        {flowSteps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{step.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Actions</h4>
                      <ul className="space-y-2">
                        {step.actions.map((action, actionIdx) => (
                          <li key={actionIdx} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-blue-600 mt-0.5">•</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Related Pages</h4>
                      <div className="flex flex-wrap gap-2">
                        {step.pages.map((page, pageIdx) => (
                          <span
                            key={pageIdx}
                            className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                          >
                            {page}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Flow Notes */}
      <Card className="p-6 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Flow Notes</h3>
        <div className="space-y-3 text-sm text-gray-700">
          <p>
            <strong>Parallel workflows:</strong> Multiple content pieces can be in different stages simultaneously.
            Team members can create new content while others are being approved or scheduled.
          </p>
          <p>
            <strong>Failure handling:</strong> If publishing fails (step 4), the system automatically retries
            and notifies the team. Content can be rescheduled or published manually from Publish Runs.
          </p>
          <p>
            <strong>Feedback loop:</strong> Insights from Reports (step 5) inform future content creation (step 1),
            helping teams optimize based on performance data.
          </p>
          <p>
            <strong>Collaboration:</strong> Team members can interact at any stage through comments, approvals,
            and the Inbox for external communications.
          </p>
        </div>
      </Card>
    </div>
  );
}
