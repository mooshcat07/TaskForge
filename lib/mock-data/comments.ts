export interface Comment {
  id: string
  taskId: string
  authorId: string
  body: string
  createdAt: string
}

export const comments: Comment[] = [
  { id: "comment-1", taskId: "task-1", authorId: "mary", body: "The updated wireframes are ready for one final accessibility pass.", createdAt: "2026-12-01T09:20:00Z" },
  { id: "comment-2", taskId: "task-1", authorId: "akuzike", body: "Great. I added the stakeholder notes to the handoff document.", createdAt: "2026-12-01T10:05:00Z" },
  { id: "comment-3", taskId: "task-2", authorId: "amos", body: "Please include a redirect fallback for expired recovery links.", createdAt: "2026-12-01T11:15:00Z" },
  { id: "comment-4", taskId: "task-3", authorId: "john", body: "Pagination is stable; I am validating large account histories now.", createdAt: "2026-12-01T12:40:00Z" },
  { id: "comment-5", taskId: "task-8", authorId: "grace", body: "The pending and rejected states match the compliance requirements.", createdAt: "2026-11-30T14:10:00Z" },
  { id: "comment-6", taskId: "task-9", authorId: "chipo", body: "Discount combinations are now covered in the checkout test plan.", createdAt: "2026-12-01T15:30:00Z" },
  { id: "comment-7", taskId: "task-11", authorId: "amos", body: "The feed grouping logic is complete; only visual QA remains.", createdAt: "2026-12-01T16:22:00Z" },
  { id: "comment-8", taskId: "task-18", authorId: "peter", body: "Found a rounding issue near the monthly limit boundary.", createdAt: "2026-12-01T08:45:00Z" },
  { id: "comment-9", taskId: "task-21", authorId: "daniel", body: "Search relevance tests improved by about 18 percent.", createdAt: "2026-11-30T17:05:00Z" },
  { id: "comment-10", taskId: "task-24", authorId: "akuzike", body: "Escalated the transaction reconciliation edge cases to operations.", createdAt: "2026-12-01T13:48:00Z" },
]
