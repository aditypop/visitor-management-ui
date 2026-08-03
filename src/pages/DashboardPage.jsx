import { logoutApi } from "@/api/auth"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

function DashboardPage() {
    const navigate = useNavigate()

    async function handleLogout() {
        await logoutApi()
        navigate("/login")
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Welcome to Visitor Management</p>
            <Button variant="outline" onClick={handleLogout}>Logout</Button>
        </div>
    )
}

export default DashboardPage
