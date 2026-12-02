export type ActivityType = "project" | "task" | "team"

export interface ActivityLog {
  id: string
  actorId: string
  type: ActivityType
  action: string
  projectId: string
  taskId?: string
  timestamp: string
}

export const activities: ActivityLog[] = [
  { id: "activity-1", actorId: "amos", type: "project", action: "created a new project", projectId: "website-redesign", timestamp: "2026-12-02T08:30:00Z" },
  { id: "activity-2", actorId: "john", type: "task", action: "moved Implement authentication flow", projectId: "taskforge-development", taskId: "task-2", timestamp: "2026-12-02T08:12:00Z" },
  { id: "activity-3", actorId: "mary", type: "task", action: "completed Update brand photography", projectId: "website-redesign", taskId: "task-17", timestamp: "2026-12-02T07:48:00Z" },
  { id: "activity-4", actorId: "peter", type: "team", action: "joined Mobile Banking Application", projectId: "mobile-banking", timestamp: "2026-12-02T07:20:00Z" },
  { id: "activity-5", actorId: "akuzike", type: "task", action: "changed the priority of Reconcile failed transactions", projectId: "mobile-banking", taskId: "task-24", timestamp: "2026-12-01T17:35:00Z" },
  { id: "activity-6", actorId: "chipo", type: "task", action: "submitted Discount logic for review", projectId: "ecommerce-platform", taskId: "task-9", timestamp: "2026-12-01T16:42:00Z" },
  { id: "activity-7", actorId: "grace", type: "project", action: "updated the deadline for Marketing Campaign", projectId: "marketing-campaign", timestamp: "2026-12-01T15:18:00Z" },
  { id: "activity-8", actorId: "daniel", type: "task", action: "completed Dashboard chart optimization", projectId: "taskforge-development", taskId: "task-7", timestamp: "2026-12-01T14:10:00Z" },
  { id: "activity-9", actorId: "tawonga", type: "team", action: "was added to TaskForge Development", projectId: "taskforge-development", timestamp: "2026-12-01T12:25:00Z" },
  { id: "activity-10", actorId: "mary", type: "project", action: "uploaded new project assets", projectId: "ecommerce-platform", timestamp: "2026-12-01T11:03:00Z" },
  { id: "activity-11", actorId: "amos", type: "task", action: "completed Archive legacy portal assets", projectId: "customer-portal", taskId: "task-25", timestamp: "2026-11-30T16:48:00Z" },
  { id: "activity-12", actorId: "john", type: "task", action: "started Configure analytics events", projectId: "ecommerce-platform", taskId: "task-19", timestamp: "2026-11-30T14:32:00Z" },
  { id: "activity-13", actorId: "peter", type: "task", action: "commented on Transfer limits testing", projectId: "mobile-banking", taskId: "task-18", timestamp: "2026-11-30T13:20:00Z" },
  { id: "activity-14", actorId: "grace", type: "team", action: "assigned a reviewer to KYC verification", projectId: "mobile-banking", timestamp: "2026-11-30T10:44:00Z" },
  { id: "activity-15", actorId: "akuzike", type: "project", action: "archived Customer Portal", projectId: "customer-portal", timestamp: "2026-11-29T17:15:00Z" },
  { id: "activity-16", actorId: "chipo", type: "task", action: "created Mobile navigation prototype", projectId: "mobile-banking", taskId: "task-13", timestamp: "2026-11-29T15:22:00Z" },
  { id: "activity-17", actorId: "daniel", type: "task", action: "started Saved payment methods", projectId: "ecommerce-platform", taskId: "task-15", timestamp: "2026-11-28T12:16:00Z" },
  { id: "activity-18", actorId: "mary", type: "project", action: "completed Marketing Campaign", projectId: "marketing-campaign", timestamp: "2026-11-28T09:40:00Z" },
  { id: "activity-19", actorId: "tawonga", type: "team", action: "updated project membership", projectId: "customer-portal", timestamp: "2026-11-27T16:05:00Z" },
  { id: "activity-20", actorId: "amos", type: "task", action: "published Customer announcement", projectId: "customer-portal", taskId: "task-10", timestamp: "2026-11-27T11:18:00Z" },
]
