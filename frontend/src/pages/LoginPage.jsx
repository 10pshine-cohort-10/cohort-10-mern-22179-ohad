import { useEffect, useState } from 'react'
import { Link } from 'react-router'

export default function LoginPage() {

    useEffect(() => {
        document.title = "Log In | WriteDown"
    }, [])

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    function validateForm() {

        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return false;
        }

        setError("");
        return true;
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const isValid = validateForm()
        if (!isValid) {
            return
        }

        setSuccess(false)
        const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "")

        if (!apiUrl) {
            setError("Set VITE_API_URL to connect the NotesApp backend.")
            return
        }

        try {
            setLoading(true)

            const response = await fetch(`${apiUrl}/users/login`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), password }),
            })
            const data = await response.json()

            if (!response.ok) {
                setError(data?.message || "Could not log in. Please try again.")
                return
            }

            const dashboardUrl = import.meta.env.VITE_AFTER_LOGIN_URL?.trim()
            if (dashboardUrl) {
                window.location.assign(dashboardUrl)
            } else {
                setSuccess(true)
            }
        } catch {
            setError("Could not log in. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <section id="signin" className="flex min-h-screen w-full flex-col bg-paper py-8">
            <form
                onSubmit={handleSubmit}
                className="flex flex-1 flex-col items-center justify-center px-6"
            >
                <div className="flex flex-col items-center text-center">
                    <Link to="/" className="text-base font-bold text-purple">NotesApp</Link>
                    <h1 className="mt-3 text-xl font-extrabold text-[#14151a] sm:text-2xl">
                        Welcome back
                    </h1>
                    <p className="mt-1 text-xs text-[#8a8a8a]">
                        Your personal notes workspace.
                    </p>
                </div>

                {/*Input Fields */}
                <div className="mt-6 w-full max-w-sm space-y-3">

                    <div>
                        <label htmlFor="email" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Email <span className="text-purple">*</span>
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your@example.com"
                            required
                            className="mt-1 w-full rounded-sm border border-[#eee7db] bg-[#faf7f2] px-4 py-2 text-sm text-[#14151a] placeholder:text-[#a3a3a3] outline-none transition-colors focus:border-purple focus:bg-white focus:ring-2 focus:ring-purple/20"
                            onChange={(e) => {
                                setEmail(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Password <span className="text-purple">*</span>
                        </label>
                        <div className="relative mt-1">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                required
                                className="w-full rounded-sm border border-[#eee7db] bg-[#faf7f2] px-4 py-2 pr-10 text-sm text-[#14151a] placeholder:text-[#a3a3a3] outline-none transition-colors focus:border-purple focus:bg-white focus:ring-2 focus:ring-purple/20"
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                }}
                            />
                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-3 flex items-center justify-center text-[#bfbfbf] transition-colors hover:text-[#f96c4c]"
                            >
                                {showPassword ? (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                ) : (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                        <circle cx="12" cy="12" r="3" />
                                        <path d="M4 4l16 16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {error ?
                        <div role="alert" className="w-full text-center text-red-700 text-sm" >{error}</div> :
                        ""}

                    {loading ?
                        <button
                            className="w-full rounded-sm bg-purple px-6 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-purple/90"
                            disabled
                        >
                            Signing In...
                        </button> :
                        <button
                            type="submit"
                            className="w-full rounded-sm cursor-pointer bg-purple px-6 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-purple/90"

                        >
                            Sign In
                        </button>}

                    {success && (
                        <p role="status" className="text-center text-sm text-purple">You’re logged in.</p>
                    )}

                    <p className="text-center text-xs text-[#6b6b6b]">
                        New to NotesApp?{" "}
                        <Link to={"/signup"} className="font-semibold text-purple hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </form>
        </section>
    )
}
