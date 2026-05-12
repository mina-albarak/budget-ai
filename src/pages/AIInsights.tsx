import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function AIInsights() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Insights</h1>
        <p className="text-muted-foreground">
          AI-generated summaries and budgeting suggestions will appear here.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Insight Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            You spent more on food this month than usual. Once transaction data is
            connected, this section will generate personalized financial insights.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default AIInsights