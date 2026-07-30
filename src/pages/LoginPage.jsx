
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <Card className="w-full max-w-sm shadow-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">
                        Login
                    </CardTitle>

                    <CardDescription>
                        Enter your email below to log into your account.
                    </CardDescription>
                </CardHeader>

                <form>
                    <CardContent className="grid gap-4">
                        {/* Email Input */}
                        <div className="grid gap-2">
                            <Label htmlFor="email">
                                Email
                            </Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                required
                            />
                        </div>

                        {/* Password Input */}
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">
                                    Password
                                </Label>

                                <a
                                    href="#"
                                    className="text-xs text-muted-foreground hover:underline"
                                >
                                    Forgot password?
                                </a>
                            </div>

                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-3">
                        <Button
                            type="submit"
                            className="w-full"
                        >
                            Sign In
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}

export default LoginPage

