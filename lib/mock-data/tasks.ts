export type TaskPriority = "Low" | "Medium" | "High" | "Urgent"
export type TaskStatus = "To Do" | "In Progress" | "In Review" | "Done"

export interface Task {
  id: string
  title: string
  description: string
  projectId: string
  assigneeId: string
  priority: TaskPriority
  status: TaskStatus
  dueDate: string
  commentCount: number
  completed: boolean
}

export const tasks: Task[] = [
  { id: "task-1", title: "Finalize homepage wireframes", description: "Resolve final layout notes and prepare wireframes for stakeholder review.", projectId: "website-redesign", assigneeId: "mary", priority: "High", status: "In Review", dueDate: "2026-12-03", commentCount: 8, completed: false },
  { id: "task-2", title: "Implement authentication flow", description: "Build sign-in, password reset and session recovery states.", projectId: "taskforge-development", assigneeId: "akuzike", priority: "Urgent", status: "In Progress", dueDate: "2026-12-05", commentCount: 12, completed: false },
  { id: "task-3", title: "Create transaction history API", description: "Implement paginated account activity endpoints and filtering.", projectId: "mobile-banking", assigneeId: "john", priority: "High", status: "In Progress", dueDate: "2026-12-08", commentCount: 5, completed: false },
  { id: "task-4", title: "Design checkout confirmation", description: "Create responsive confirmation and receipt states.", projectId: "ecommerce-platform", assigneeId: "peter", priority: "Medium", status: "To Do", dueDate: "2026-12-11", commentCount: 3, completed: false },
  { id: "task-5", title: "Prepare campaign launch assets", description: "Export approved creative assets for each digital channel.", projectId: "marketing-campaign", assigneeId: "grace", priority: "Medium", status: "Done", dueDate: "2026-11-25", commentCount: 6, completed: true },
  { id: "task-6", title: "Run accessibility audit", description: "Check keyboard navigation, contrast and landmark structure.", projectId: "website-redesign", assigneeId: "akuzike", priority: "High", status: "To Do", dueDate: "2026-12-02", commentCount: 4, completed: false },
  { id: "task-7", title: "Optimize dashboard charts", description: "Reduce re-renders and improve chart loading behavior.", projectId: "taskforge-development", assigneeId: "daniel", priority: "Medium", status: "In Progress", dueDate: "2026-12-09", commentCount: 2, completed: false },
  { id: "task-8", title: "Review KYC verification states", description: "Document and validate identity verification edge cases.", projectId: "mobile-banking", assigneeId: "grace", priority: "Urgent", status: "In Review", dueDate: "2026-12-04", commentCount: 7, completed: false },
  { id: "task-9", title: "Add subscription discount logic", description: "Support campaign discounts without affecting recurring totals.", projectId: "ecommerce-platform", assigneeId: "chipo", priority: "High", status: "In Progress", dueDate: "2026-12-15", commentCount: 9, completed: false },
  { id: "task-10", title: "Publish customer announcement", description: "Publish the completed portal migration announcement.", projectId: "customer-portal", assigneeId: "amos", priority: "Low", status: "Done", dueDate: "2026-11-29", commentCount: 3, completed: true },
  { id: "task-11", title: "Build project activity timeline", description: "Create grouped activity records for project workspaces.", projectId: "taskforge-development", assigneeId: "amos", priority: "Medium", status: "In Review", dueDate: "2026-12-06", commentCount: 11, completed: false },
  { id: "task-12", title: "Migrate help center content", description: "Move top support articles into the new knowledge base.", projectId: "customer-portal", assigneeId: "tawonga", priority: "Low", status: "Done", dueDate: "2026-11-20", commentCount: 2, completed: true },
  { id: "task-13", title: "Create mobile navigation prototype", description: "Prototype bottom navigation and adaptive menu behavior.", projectId: "mobile-banking", assigneeId: "chipo", priority: "Medium", status: "To Do", dueDate: "2026-12-16", commentCount: 4, completed: false },
  { id: "task-14", title: "Audit campaign email deliverability", description: "Verify sender configuration and test major mailbox providers.", projectId: "marketing-campaign", assigneeId: "akuzike", priority: "High", status: "Done", dueDate: "2026-11-27", commentCount: 5, completed: true },
  { id: "task-15", title: "Implement saved payment methods", description: "Allow customers to securely save and remove payment methods.", projectId: "ecommerce-platform", assigneeId: "daniel", priority: "High", status: "To Do", dueDate: "2026-12-19", commentCount: 6, completed: false },
  { id: "task-16", title: "Write dashboard empty states", description: "Document and implement clear empty states for every dashboard widget.", projectId: "taskforge-development", assigneeId: "tawonga", priority: "Low", status: "Done", dueDate: "2026-11-30", commentCount: 1, completed: true },
  { id: "task-17", title: "Update brand photography", description: "Crop and optimize approved photography for responsive layouts.", projectId: "website-redesign", assigneeId: "mary", priority: "Medium", status: "Done", dueDate: "2026-11-26", commentCount: 3, completed: true },
  { id: "task-18", title: "Test transfer limits", description: "Test daily and monthly transfer limit calculations.", projectId: "mobile-banking", assigneeId: "peter", priority: "Urgent", status: "In Review", dueDate: "2026-12-07", commentCount: 10, completed: false },
  { id: "task-19", title: "Configure analytics events", description: "Instrument the key storefront conversion and checkout events.", projectId: "ecommerce-platform", assigneeId: "john", priority: "Medium", status: "In Progress", dueDate: "2026-12-13", commentCount: 4, completed: false },
  { id: "task-20", title: "Create partner launch brief", description: "Summarize launch goals, assets and partner responsibilities.", projectId: "marketing-campaign", assigneeId: "mary", priority: "Low", status: "Done", dueDate: "2026-11-22", commentCount: 2, completed: true },
  { id: "task-21", title: "Resolve portal search relevance", description: "Improve ranking for support article and account document searches.", projectId: "customer-portal", assigneeId: "daniel", priority: "Medium", status: "In Progress", dueDate: "2026-12-10", commentCount: 5, completed: false },
  { id: "task-22", title: "QA responsive project cards", description: "Verify project cards across mobile, tablet and desktop breakpoints.", projectId: "taskforge-development", assigneeId: "chipo", priority: "Medium", status: "To Do", dueDate: "2026-12-14", commentCount: 7, completed: false },
  { id: "task-23", title: "Review homepage SEO metadata", description: "Approve title, description and structured content metadata.", projectId: "website-redesign", assigneeId: "grace", priority: "Low", status: "In Review", dueDate: "2026-12-01", commentCount: 3, completed: false },
  { id: "task-24", title: "Reconcile failed transactions", description: "Document failure reasons and expected customer notifications.", projectId: "mobile-banking", assigneeId: "akuzike", priority: "Urgent", status: "To Do", dueDate: "2026-12-01", commentCount: 8, completed: false },
  { id: "task-25", title: "Archive legacy portal assets", description: "Remove deprecated assets and confirm retention requirements.", projectId: "customer-portal", assigneeId: "amos", priority: "Low", status: "Done", dueDate: "2026-11-18", commentCount: 1, completed: true },
]
