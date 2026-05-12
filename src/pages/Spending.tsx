import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function Spending() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Spending</h1>
        <p className="text-muted-foreground">
          Review transactions and spending categories.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b pb-2">
              <span>Groceries</span>
              <span>$82.40</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span>Coffee</span>
              <span>$6.75</span>
            </div>
            <div className="flex justify-between">
              <span>Phone Bill</span>
              <span>$65.00</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Spending