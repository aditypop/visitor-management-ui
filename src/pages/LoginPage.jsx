import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import heroImg from "@/assets/hero.png"

function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" })
    const [errors, setErrors] = useState({})

    function validate() {
        const errs = {}
        if (!form.email) {
            errs.email = "Email is required"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            errs.email = "Enter a valid email address"
        }
        if (!form.password) {
            errs.password = "Password is required"
        } else if (form.password.length < 6) {
            errs.password = "Password must be at least 6 characters"
        }
        return errs
    }

    function handleChange(e) {
        const { id, value } = e.target
        setForm(prev => ({ ...prev, [id]: value }))
        if (errors[id]) setErrors(prev => ({ ...prev, [id]: "" }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            return
        }
        console.log("Login:", form)
    }

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left — Hero Image Panel */}
            <div className="relative hidden md:flex md:w-1/2 flex-col justify-end overflow-hidden">
                <img
                    src={heroImg}
                    alt="Visitor Management"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 p-10 text-white">
                    <h1 className="text-3xl font-bold mb-2">Visitor Management</h1>
                    <p className="text-white/70 text-sm">
                        Manage your visitors securely and efficiently.
                    </p>
                </div>
            </div>

            {/* Mobile — Top banner */}
            <div className="relative md:hidden h-48 overflow-hidden">
                <img
                    src={heroImg}
                    alt="Visitor Management"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <h1 className="text-2xl font-bold text-white">Visitor Management</h1>
                </div>
            </div>

            {/* Right — Login Form */}
            <div className="flex flex-1 items-center justify-center bg-muted/40 px-4 py-10">
                <Card className="w-full max-w-md shadow-lg sm:px-2 sm:py-4">
                    <CardHeader className="text-center space-y-1 pb-6">
                        <CardTitle className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Welcome back
                        </CardTitle>
                        <CardDescription className="text-sm">
                            Enter your credentials to access your account
                        </CardDescription>
                    </CardHeader>

                    <form onSubmit={handleSubmit} noValidate>
                        <CardContent className="grid gap-5">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    aria-invalid={!!errors.email}
                                    className="h-10 text-base sm:text-sm"
                                />
                                {errors.email && (
                                    <p className="text-xs text-destructive">{errors.email}</p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Password</Label>
                                    <a
                                        href="#"
                                        className="text-xs text-muted-foreground hover:text-foreground hover:underline transition-colors"
                                    >
                                        Forgot password?
                                    </a>
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={handleChange}
                                    aria-invalid={!!errors.password}
                                    className="h-10 text-base sm:text-sm"
                                />
                                {errors.password && (
                                    <p className="text-xs text-destructive">{errors.password}</p>
                                )}
                            </div>

                            <Button type="submit" className="w-full mt-1 h-10 text-sm sm:text-base" size="lg">
                                Sign In
                            </Button>
                        </CardContent>
                    </form>
                </Card>
            </div>
        </div>
    )
}

export default LoginPage
