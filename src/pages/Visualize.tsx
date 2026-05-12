import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function Visualize() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Visualize</h1>
        <p className="text-muted-foreground">
          Charts and graphs will show monthly spending patterns.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Spending Chart Placeholder</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-72 items-center justify-center rounded-lg border border-dashed text-muted-foreground">
            Chart area coming next
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Visualize