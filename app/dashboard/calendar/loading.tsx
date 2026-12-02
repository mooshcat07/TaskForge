import { PageHeaderLoading, CalendarLoading } from "../_components/page-loading"

export default function CalendarLoadingPage() {
  return <div aria-busy="true" aria-label="Loading calendar" className="mx-auto max-w-[1500px]"><PageHeaderLoading /><CalendarLoading /></div>
}
