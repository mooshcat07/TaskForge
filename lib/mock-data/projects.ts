import type { User } from "./users"

export type ProjectStatus = "Active" | "Completed" | "Archived"

export interface ProjectMember {
  userId: string
  role: "Project Lead" | "Developer" | "Designer" | "Manager" | "Stakeholder"
  joinedAt: string
}

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  progress: number
  dueDate: string
  imageUrl: string
  memberIds: string[]
  members: ProjectMember[]
}

export const projects: Project[] = [
  { id: "website-redesign", name: "Website Redesign", description: "Refresh our marketing website with a more accessible and conversion-focused experience.", status: "Active", progress: 68, dueDate: "2026-12-18", imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop", memberIds: ["akuzike", "mary", "chipo", "john"], members: [{ userId: "akuzike", role: "Project Lead", joinedAt: "2026-09-04" }, { userId: "mary", role: "Designer", joinedAt: "2026-09-04" }, { userId: "chipo", role: "Developer", joinedAt: "2026-09-08" }, { userId: "john", role: "Manager", joinedAt: "2026-09-10" }] },
  { id: "mobile-banking", name: "Mobile Banking Application", description: "Build a secure mobile banking experience for everyday customer transactions.", status: "Active", progress: 54, dueDate: "2027-01-24", imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop", memberIds: ["amos", "john", "peter", "grace"], members: [{ userId: "amos", role: "Project Lead", joinedAt: "2026-08-18" }, { userId: "john", role: "Developer", joinedAt: "2026-08-18" }, { userId: "peter", role: "Developer", joinedAt: "2026-08-22" }, { userId: "grace", role: "Manager", joinedAt: "2026-08-25" }] },
  { id: "taskforge-development", name: "TaskForge Development", description: "Ship the next generation of TaskForge project and team collaboration tools.", status: "Active", progress: 82, dueDate: "2026-12-12", imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop", memberIds: ["akuzike", "amos", "daniel", "tawonga"], members: [{ userId: "akuzike", role: "Project Lead", joinedAt: "2026-07-12" }, { userId: "amos", role: "Developer", joinedAt: "2026-07-12" }, { userId: "daniel", role: "Developer", joinedAt: "2026-07-16" }, { userId: "tawonga", role: "Stakeholder", joinedAt: "2026-07-20" }] },
  { id: "ecommerce-platform", name: "E-commerce Platform", description: "Expand the storefront with subscriptions, promotions and a faster checkout.", status: "Active", progress: 47, dueDate: "2027-02-10", imageUrl: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=900&auto=format&fit=crop", memberIds: ["mary", "chipo", "daniel", "peter"], members: [{ userId: "mary", role: "Project Lead", joinedAt: "2026-10-01" }, { userId: "chipo", role: "Developer", joinedAt: "2026-10-01" }, { userId: "daniel", role: "Developer", joinedAt: "2026-10-05" }, { userId: "peter", role: "Designer", joinedAt: "2026-10-07" }] },
  { id: "marketing-campaign", name: "Marketing Campaign", description: "Coordinate the Q1 launch campaign across digital, email and field channels.", status: "Completed", progress: 100, dueDate: "2026-11-28", imageUrl: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=900&auto=format&fit=crop", memberIds: ["akuzike", "grace", "tawonga", "mary"], members: [{ userId: "akuzike", role: "Manager", joinedAt: "2026-09-20" }, { userId: "grace", role: "Project Lead", joinedAt: "2026-09-20" }, { userId: "tawonga", role: "Stakeholder", joinedAt: "2026-09-22" }, { userId: "mary", role: "Designer", joinedAt: "2026-09-24" }] },
  { id: "customer-portal", name: "Customer Portal", description: "Create a single support and account portal for enterprise customers.", status: "Archived", progress: 91, dueDate: "2026-10-31", imageUrl: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900&auto=format&fit=crop", memberIds: ["amos", "peter", "chipo", "akuzike"], members: [{ userId: "amos", role: "Project Lead", joinedAt: "2026-06-10" }, { userId: "peter", role: "Developer", joinedAt: "2026-06-10" }, { userId: "chipo", role: "Designer", joinedAt: "2026-06-12" }, { userId: "akuzike", role: "Stakeholder", joinedAt: "2026-06-15" }] },
]
