import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function Budget() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Budget</h1>
        <p className="text-muted-foreground">
          Set monthly limits and track how much room you have left.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">$2,500</p>
            <p className="text-sm text-muted-foreground">Planned spending</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spent So Far</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">$1,240</p>
            <p className="text-sm text-muted-foreground">Across all categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">$1,260</p>
            <p className="text-sm text-muted-foreground">Available this month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Budget