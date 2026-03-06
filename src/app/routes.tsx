import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { Overview } from "./pages/Overview";
import { BrandKit } from "./pages/BrandKit";
import { Templates } from "./pages/Templates";
import { ContentLibrary } from "./pages/ContentLibrary";
import { Calendar } from "./pages/Calendar";
import { PublishRuns } from "./pages/PublishRuns";
import { PublishedContents } from "./pages/PublishedContents";
import { PublishedContentDetail } from "./pages/PublishedContentDetail";
import { PublishedContentReplies } from "./pages/PublishedContentReplies";
import { PlatformDetail } from "./pages/PlatformDetail";
import { Approvals } from "./pages/Approvals";
import { Campaigns } from "./pages/Campaigns";
import { Inbox } from "./pages/Inbox";
import { Reports } from "./pages/Reports";
import { Integrations } from "./pages/Integrations";
import { TeamRoles } from "./pages/TeamRoles";
import { Notifications } from "./pages/Notifications";
import { Billing } from "./pages/Billing";
import { Settings } from "./pages/Settings";
import { UserFlow } from "./pages/UserFlow";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Overview },
      { path: "brand-kit", Component: BrandKit },
      { path: "templates", Component: Templates },
      { path: "content-library", Component: ContentLibrary },
      { path: "calendar", Component: Calendar },
      { path: "publish-runs", Component: PublishRuns },
      { path: "published-contents", Component: PublishedContents },
      { path: "published-contents/:id", Component: PublishedContentDetail },
      { path: "published-contents/:id/platform/:platform", Component: PlatformDetail },
      { path: "published-contents/:id/replies", Component: PublishedContentReplies },
      { path: "approvals", Component: Approvals },
      { path: "campaigns", Component: Campaigns },
      { path: "inbox", Component: Inbox },
      { path: "reports", Component: Reports },
      { path: "integrations", Component: Integrations },
      { path: "team-roles", Component: TeamRoles },
      { path: "notifications", Component: Notifications },
      { path: "billing", Component: Billing },
      { path: "settings", Component: Settings },
      { path: "user-flow", Component: UserFlow },
    ],
  },
]);