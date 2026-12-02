"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { currentUser } from "@/lib/mock-data"

export default function SettingsPage() {
  const [section, setSection] = useState("Profile")
  const [theme, setTheme] = useState("Light")
  return (
    <div className="mx-auto max-w-[1100px]">
      <div className="mb-6"><h1 className="text-2xl font-semibold">Settings</h1><p className="mt-1 text-sm text-muted-foreground">Manage your profile and workspace preferences.</p></div>
      <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)]">
        <nav className="flex md:flex-col gap-1 overflow-x-auto">{["Profile", "Preferences", "Appearance", "Account"].map((item) => <button key={item} onClick={() => setSection(item)} className={`shrink-0 rounded-md px-3 py-2 text-left text-sm ${section === item ? "bg-muted font-medium" : "text-muted-foreground hover:bg-muted"}`}>{item}</button>)}</nav>
        <Card className="p-6">
          {section === "Profile" && <div><h2 className="font-semibold">Profile</h2><div className="mt-5 flex items-center gap-4"><Avatar className="size-16"><AvatarImage src={currentUser.avatarUrl} /><AvatarFallback>AM</AvatarFallback></Avatar><Button variant="outline">Change photo</Button></div><form className="mt-6 max-w-lg space-y-4"><div><label className="mb-1.5 block text-sm font-medium">Full name</label><Input defaultValue={currentUser.name} /></div><div><label className="mb-1.5 block text-sm font-medium">Email</label><Input defaultValue={currentUser.email} type="email" /></div><Button type="button">Save Changes</Button></form></div>}
          {section === "Preferences" && <div><h2 className="font-semibold">Preferences</h2><div className="mt-5 max-w-lg space-y-5"><div><label className="mb-1.5 block text-sm font-medium">Timezone</label><Select defaultValue="Africa/Blantyre"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Africa/Blantyre">Africa/Blantyre (GMT+2)</SelectItem><SelectItem value="Europe/London">Europe/London</SelectItem><SelectItem value="America/New_York">America/New York</SelectItem></SelectContent></Select></div><div><label className="mb-1.5 block text-sm font-medium">Date format</label><Select defaultValue="MMM d, yyyy"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="MMM d, yyyy">MMM d, yyyy</SelectItem><SelectItem value="dd/MM/yyyy">dd/MM/yyyy</SelectItem></SelectContent></Select></div><div className="flex items-center justify-between rounded-md border p-3"><div><p className="text-sm font-medium">Email notifications</p><p className="text-xs text-muted-foreground">Receive project and task updates</p></div><Switch defaultChecked /></div><div className="flex items-center justify-between rounded-md border p-3"><div><p className="text-sm font-medium">Task reminders</p><p className="text-xs text-muted-foreground">Receive reminders before deadlines</p></div><Switch defaultChecked /></div></div></div>}
          {section === "Appearance" && <div><h2 className="font-semibold">Appearance</h2><div className="mt-5 grid gap-3 sm:grid-cols-3">{["Light", "Dark", "System"].map((item) => <button key={item} onClick={() => setTheme(item)} className={`rounded-lg border p-4 text-left ${theme === item ? "ring-2 ring-foreground" : ""}`}><div className={`mb-3 h-16 rounded ${item === "Dark" ? "bg-neutral-900" : item === "System" ? "bg-gradient-to-r from-neutral-900 to-white" : "bg-neutral-100"}`} /><p className="text-sm font-medium">{item}</p></button>)}</div></div>}
          {section === "Account" && <div><h2 className="font-semibold">Account</h2><dl className="mt-5 grid max-w-lg grid-cols-2 gap-4 border-b pb-5 text-sm"><dt className="text-muted-foreground">Account created</dt><dd>January 14, 2025</dd><dt className="text-muted-foreground">Plan</dt><dd>TaskForge Team</dd></dl><div className="mt-6"><h3 className="text-sm font-semibold text-red-600">Danger zone</h3><Dialog><DialogTrigger render={<Button variant="destructive" className="mt-3">Delete account</Button>} /><DialogContent><DialogHeader><DialogTitle>Delete account?</DialogTitle></DialogHeader><p className="text-sm text-muted-foreground">This is a mock confirmation. No account data will be deleted.</p><DialogFooter><Button variant="outline">Cancel</Button><Button variant="destructive">Delete account</Button></DialogFooter></DialogContent></Dialog></div></div>}
        </Card>
      </div>
    </div>
  )
}
