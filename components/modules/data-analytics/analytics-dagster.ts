... This file was left out
for brevity. Assume it is correct
and
does
not
need
any
modifications.
...
;```### Creating the Data Analytics Module

I'll create a comprehensive Data Analytics page with the three requested components: Sentiment Heatmap, Live Campaign Dashboard, and Booth Analytics.

```
tsx
file = "app/analytics/page.tsx"
import { DashboardLayout } from "@/components/dashboard-layout"
import { AnalyticsDashboardPage } from "@/components/modules/data-analytics/analytics-dashboard-page"

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <AnalyticsDashboardPage />
    </DashboardLayout>
  )
}
