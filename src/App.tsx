import { BarChart3, Bot, CreditCard, PieChart } from "lucide-react"
import { NavLink, Route, Routes } from "react-router-dom"
import Budget from "./pages/Budget"
import Spending from "./pages/Spending"
import Visualize from "./pages/Visualize"
import AIInsights from "./pages/AIInsights"

const navItems = [
  {
    label: "Budget",
    path: "/",
    icon: CreditCard,
  },
  {
    label: "Spending",
    path: "/spending",
    icon: BarChart3,
  },
  {
    label: "Visualize",
    path: "/visualize",
    icon: PieChart,
  },
  {
    label: "AI Insights",
    path: "/ai-insights",
    icon: Bot,
  },
]

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r bg-muted/30 p-6 md:block">
          <div className="mb-10">
            <h1 className="text-2xl font-bold tracking-tight">Budget AI</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Personal finance dashboard
            </p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </aside>

        <main className="flex-1">
          <header className="border-b px-6 py-4">
            <div>
              <h2 className="text-xl font-semibold">Frontend Foundation</h2>
              <p className="text-sm text-muted-foreground">
                Day 1 shell: navigation, layout, and dashboard placeholders.
              </p>
            </div>
          </header>

          <div className="p-6">
            <Routes>
              <Route path="/" element={<Budget />} />
              <Route path="/spending" element={<Spending />} />
              <Route path="/visualize" element={<Visualize />} />
              <Route path="/ai-insights" element={<AIInsights />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App