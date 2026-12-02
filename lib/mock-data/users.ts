export type UserRole = "Owner" | "Admin" | "Manager" | "Member" | "Viewer"

export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string
  role: UserRole
  status: "active" | "away"
  joinedAt: string
}

export const users: User[] = [
  { id: "akuzike", name: "Akuzike Misomali", email: "akuzikefoxmisomali@gmail.com", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop&crop=faces", role: "Owner", status: "active", joinedAt: "2025-01-14" },
  { id: "amos", name: "Amos Banda", email: "amos.banda@example.com", avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128&h=128&fit=crop&crop=faces", role: "Admin", status: "active", joinedAt: "2025-02-03" },
  { id: "mary", name: "Mary Phiri", email: "mary.phiri@example.com", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=faces", role: "Manager", status: "active", joinedAt: "2025-02-10" },
  { id: "john", name: "John Mwale", email: "john.mwale@example.com", avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=128&h=128&fit=crop&crop=faces", role: "Member", status: "away", joinedAt: "2025-03-18" },
  { id: "peter", name: "Peter Nyirenda", email: "peter.nyirenda@example.com", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=faces", role: "Member", status: "active", joinedAt: "2025-04-01" },
  { id: "chipo", name: "Chipo Kamanga", email: "chipo.kamanga@example.com", avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=128&h=128&fit=crop&crop=faces", role: "Member", status: "active", joinedAt: "2025-04-22" },
  { id: "tawonga", name: "Tawonga Lungu", email: "tawonga.lungu@example.com", avatarUrl: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=128&h=128&fit=crop&crop=faces", role: "Viewer", status: "away", joinedAt: "2025-05-08" },
  { id: "daniel", name: "Daniel Tembo", email: "daniel.tembo@example.com", avatarUrl: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=128&h=128&fit=crop&crop=faces", role: "Member", status: "active", joinedAt: "2025-05-16" },
  { id: "grace", name: "Grace Kachingwe", email: "grace.kachingwe@example.com", avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=128&h=128&fit=crop&crop=faces", role: "Manager", status: "active", joinedAt: "2025-06-02" },
]

export const currentUser = users[0]
